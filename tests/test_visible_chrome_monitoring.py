"""Visible Chrome monitoring: headed + preview same session; mocked 429 hold. No live Scholar."""
import threading
import time
import tkinter as tk
from unittest.mock import MagicMock, patch

import pytest
from gui_app import ScholarScraperGUI
from run_scraper import PipelineResult
from scholar_scraper.browser import (
    AccessBlockedError,
    ManualVerificationCancelled,
    ProfileData,
    _hold_visible_rate_limit,
    _scrape,
    bring_browser_window_to_foreground,
)
from tests.test_gui_integration import make_profile_for_scholar_a, wait_for_gui_job


@pytest.fixture(scope="module")
def desktop():
    root = tk.Tk()
    root.withdraw()
    yield root
    root.destroy()


@pytest.fixture
def app(tmp_path, desktop):
    root = tk.Toplevel(desktop)
    gui = ScholarScraperGUI(root, output_dir=tmp_path, show_dialogs=False)
    root.update()
    yield gui
    gui.is_running = False
    gui._on_close()


def test_show_browser_passes_headed_and_preview_together(app):
    received = {}

    def runner(**kw):
        received.update(kw)
        return PipelineResult(0, "SUCCESS", "ok")

    app.pipeline_runner = runner
    app.set_url(make_profile_for_scholar_a().requested_url)
    app.headed_var.set(True)
    app.manual_var.set(False)
    assert app.start_step1_profile_scraping()
    wait_for_gui_job(app, app.root)
    assert received["headed"] is True
    assert received["manual"] is False
    assert callable(received.get("preview_callback"))
    assert app.preview_workspace.mode == "finished"


def test_unchecked_show_browser_stays_headless_without_preview(app):
    received = {}

    def runner(**kw):
        received.update(kw)
        return PipelineResult(0, "SUCCESS", "ok")

    app.pipeline_runner = runner
    app.set_url(make_profile_for_scholar_a().requested_url)
    app.headed_var.set(False)
    app.manual_var.set(False)
    assert app.start_step1_profile_scraping()
    wait_for_gui_job(app, app.root)
    assert received["headed"] is False
    assert "preview_callback" not in received
    assert app.preview_workspace.mode == "idle"


def test_preview_status_rate_limit_and_loading(app):
    app.headed_var.set(True)
    app._begin_operation("scrape")
    app._handle_progress_event(dict(phase="step1_opening", preview_status="Loading Google Scholar Profile"))
    assert "Loading Google Scholar Profile" in app.preview_workspace.status.get()
    assert app.preview_workspace.badge.cget("bg") == "#DBEAFE"
    app._handle_progress_event(dict(
        phase="manual_rate_limited",
        preview_status="HTTP 429 • Rate Limited",
        message="Server temporarily limited requests (HTTP 429).",
        blocked_url="https://scholar.google.com/citations?user=[REDACTED]",
        http_status=429,
    ))
    assert "HTTP 429" in app.preview_workspace.status.get()
    assert app.preview_workspace.badge.cget("bg") == "#FEE2E2"
    assert str(app.cancel_manual_btn["state"]) == "normal"
    app._settle_operation("BLOCKED")
    assert "HTTP 429" in app.preview_workspace.status.get()


def test_hold_visible_rate_limit_cancels_without_retry():
    page = MagicMock()
    page.is_closed.return_value = False
    page.url = "https://scholar.google.com/citations?user=TEST429"
    events = []
    cancel = threading.Event()

    def progress(ev):
        events.append(ev)

    def trip():
        time.sleep(0.15)
        cancel.set()

    threading.Thread(target=trip, daemon=True).start()
    with pytest.raises(ManualVerificationCancelled):
        _hold_visible_rate_limit(
            page, "HTTP 429", wait_s=30.0,
            progress_callback=progress, cancel_event=cancel,
            blocked_url=page.url, http_status=429,
        )
    assert any(e.get("phase") == "manual_rate_limited" for e in events)
    assert any("temporarily limited" in (e.get("message") or "") for e in events)
    page.goto.assert_not_called()
    page.reload.assert_not_called()


def test_headed_429_holds_then_raises_without_retry():
    mock_page = MagicMock()
    mock_page.url = "https://scholar.google.com/citations?hl=en&user=vdh-mOQAAAAJ"
    mock_page.is_closed.return_value = False
    mock_browser = MagicMock()
    mock_context = MagicMock()
    mock_context.new_page.return_value = mock_page
    mock_browser.new_context.return_value = mock_context
    mock_resp = MagicMock()
    mock_resp.status = 429
    mock_page.goto.return_value = mock_resp
    data = ProfileData(requested_url="https://scholar.google.com/citations?hl=en&user=vdh-mOQAAAAJ")
    events = []

    with patch("scholar_scraper.browser._launch", return_value=mock_browser), \
         patch("scholar_scraper.browser.bring_browser_window_to_foreground") as focus, \
         patch("scholar_scraper.browser._hold_visible_rate_limit") as hold, \
         patch("scholar_scraper.browser.sync_playwright"):
        with pytest.raises(AccessBlockedError):
            _scrape(
                data, data.requested_url, headless=False, delay=0.01, timeout_s=5.0,
                max_show_more=1, channel="auto", manual=False, manual_wait_s=1.0,
                progress_callback=events.append,
            )
    focus.assert_called_once()
    hold.assert_called_once()
    mock_page.goto.assert_called_once()


def test_bring_to_foreground_uses_existing_page_cdp():
    page = MagicMock()
    session = page.context.new_cdp_session.return_value
    session.send.side_effect = [
        {"windowId": 7},
        None,
    ]
    bring_browser_window_to_foreground(page)
    page.bring_to_front.assert_called_once()
    page.context.new_cdp_session.assert_called_once_with(page)
    session.send.assert_any_call("Browser.getWindowForTarget")
    session.send.assert_any_call(
        "Browser.setWindowBounds",
        {"windowId": 7, "bounds": {"windowState": "normal"}},
    )
    session.detach.assert_called_once()
