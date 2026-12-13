"""Preview regressions. No live Scholar traffic or refresh batch is permitted."""
import base64
import io
import threading
import tkinter as tk
from unittest.mock import Mock, patch

import pytest
from PIL import Image
from gui_app import ScholarScraperGUI
from run_scraper import PipelineResult, execute_scraper_pipeline
from scholar_scraper.browser_preview import BrowserPreview
from tests.test_gui_integration import make_profile_for_scholar_a, wait_for_gui_job


def image_bytes(color='navy'):
    stream = io.BytesIO()
    Image.new('RGB', (800, 400), color).save(stream, format='JPEG')
    return stream.getvalue()


def event(payload=None, sid=1):
    return dict(data=base64.b64encode(payload or image_bytes()).decode(), sessionId=sid)


def browser_fixture():
    page = Mock()
    page.url = 'https://scholar.google.com/citations?user=CASE_ID'
    return page


def test_uses_existing_page_no_navigation_and_owner_thread():
    page = browser_fixture(); received = []
    capture = BrowserPreview(page, lambda data: received.append((threading.get_ident(), data)), 'CASE_ID')
    capture.start(); capture._frame(event()); capture.close()
    page.context.new_cdp_session.assert_called_once_with(page)
    page.context.new_cdp_session.return_value.send.assert_any_call('Page.startScreencast',
        dict(format='jpeg',quality=85,maxWidth=1920,maxHeight=1400,everyNthFrame=2))
    page.goto.assert_not_called(); page.context.new_page.assert_not_called()
    assert received[0][0] == threading.get_ident()
    assert received[0][1]['image'] == image_bytes()
    page.context.new_cdp_session.return_value.detach.assert_called_once()


def test_disabled_capture_does_not_create_cdp_session():
    page = browser_fixture(); BrowserPreview(page, None, 'CASE_ID').start()
    page.context.new_cdp_session.assert_not_called()


def test_throttle_and_acknowledge_dropped_frames():
    page = browser_fixture(); receive = Mock()
    capture = BrowserPreview(page, receive, 'CASE_ID', interval=1)
    capture.start()
    with patch('scholar_scraper.browser_preview.time.monotonic', side_effect=[1, 1.1, 2.2]):
        for sid in range(3): capture._frame(event(sid=sid))
    assert receive.call_count == 2
    session = page.context.new_cdp_session.return_value
    assert sum(c.args[0] == 'Page.screencastFrameAck' for c in session.send.call_args_list) == 3
    capture.close()


@pytest.mark.parametrize('url', ['https://scholar.google.com/sorry/index',
    'https://scholar.google.com/citations?user=case_id', 'https://example.com/citations?user=CASE_ID'])
def test_unrelated_or_previous_profile_not_delivered(url):
    page = browser_fixture(); page.url = url; receive = Mock()
    capture = BrowserPreview(page, receive, 'CASE_ID'); capture.start(); capture._frame(event()); capture.close()
    receive.assert_not_called()


def test_preview_failure_is_nonfatal_and_thread_ownership_enforced():
    page = browser_fixture(); receive = Mock(side_effect=ValueError('image failure'))
    capture = BrowserPreview(page, receive, 'CASE_ID'); capture.start(); capture._frame(event())
    assert capture.failed
    capture.close()
    capture = BrowserPreview(page, receive, 'CASE_ID'); capture.start()
    calls_before = page.context.new_cdp_session.return_value.send.call_count
    thread = threading.Thread(target=lambda: capture._frame(event()))
    thread.start(); thread.join()
    assert capture.failed
    assert page.context.new_cdp_session.return_value.send.call_count == calls_before
    capture.close()
    page.context.new_cdp_session.side_effect = RuntimeError('CDP unsupported')
    BrowserPreview(page, receive, 'CASE_ID').start()  # must not raise


@pytest.mark.parametrize('headed,manual,expected', [(False,False,True),(True,False,True),(False,True,True)])
def test_pipeline_forwards_preview_independent_of_window(tmp_path, headed, manual, expected):
    profile = make_profile_for_scholar_a(); scraper = Mock(return_value=profile); callback = Mock()
    result = execute_scraper_pipeline(url=profile.requested_url, output_dir=tmp_path,
        headed=headed, manual=manual, scrape_profile_fn=scraper, preview_callback=callback)
    assert result.status == 'SUCCESS'
    assert ('preview_callback' in scraper.call_args.kwargs) == expected
    if expected:
        assert scraper.call_args.kwargs['preview_callback'] is callback


@pytest.fixture(scope='module')
def desktop():
    root = tk.Tk(); root.withdraw()
    yield root
    root.destroy()


@pytest.fixture
def app(tmp_path, desktop):
    root = tk.Toplevel(desktop)
    gui = ScholarScraperGUI(root, output_dir=tmp_path, show_dialogs=False)
    root.geometry('1460x820'); root.update()
    yield gui
    gui.is_running = False; gui._on_close()


def test_two_columns_and_guide_placeholder(app):
    assert app.preview_workspace.grid_info()['column'] == 1
    assert app.status_panel.grid_info()['column'] == 0
    assert app.progress_bar.master.master == app.status_panel
    assert app.log_panel.master == app.content
    app.preview_workspace.guide_button.invoke()
    assert app.preview_workspace.mode == 'guide'
    assert app.preview_workspace.video.player is not None


def test_automatic_preview_and_no_capture_when_unchecked(app):
    profile = make_profile_for_scholar_a(); got = {}
    def run(**kwargs):
        got.update(kwargs)
        if kwargs.get('preview_callback'):
            kwargs['preview_callback'](dict(image=image_bytes(),url=profile.requested_url,google_scholar_id=profile.google_scholar_id))
        return PipelineResult(0,'SUCCESS','Saved')
    app.pipeline_runner = run; app.set_url(profile.requested_url)
    app.headed_var.set(False); app.start_step1_profile_scraping(); wait_for_gui_job(app,app.root)
    assert 'preview_callback' not in got and app.preview_workspace.mode == 'idle'
    got.clear(); app.headed_var.set(True); app.start_step1_profile_scraping(); wait_for_gui_job(app,app.root)
    assert callable(got['preview_callback']) and app.preview_workspace.mode == 'finished'
    assert app.preview_workspace.source is not None
    assert app.pipeline_runner is run  # explicitly isolated injected runner


def test_latest_frame_queue_stale_guard_and_aspect_ratio(app):
    app.headed_var.set(True); app._begin_operation('scrape'); old = app._preview_sink()
    for i in range(50): old(dict(image=image_bytes(),url=str(i),google_scholar_id='A'))
    assert app._preview_frames.qsize() == 1
    app._consume_preview(); app.root.update()
    assert app.preview_workspace.url.get() == '49'
    photo = app.preview_workspace.photo
    assert abs(photo.width()/photo.height()-2) < .02
    assert photo.width() <= app.preview_workspace.canvas.winfo_width()
    app._begin_operation('scrape'); old(dict(image=image_bytes(),url='OLD',google_scholar_id='A'))
    app._consume_preview()
    assert app.preview_workspace.source is None
    app._settle_operation('FAILED'); app._preview_sink()(dict(image=image_bytes(),url='late'))
    app._consume_preview(); assert app.preview_workspace.source is None


def test_preview_errors_leave_operation_running_and_guide_cannot_interrupt(app):
    app.headed_var.set(True); app._begin_operation('scrape')
    app.preview_workspace.show_guide(); assert app.preview_workspace.mode == 'live'
    app._preview_sink()(dict(image=b'invalid',url='test')); app._consume_preview()
    assert app.is_running and app.operation_state == 'RUNNING'
    assert 'Preview rendering failed' in app.log_text.get('1.0', 'end')
    app._handle_progress_event(dict(phase='manual_verification_required'))
    assert 'Verification Required' in app.preview_workspace.status.get()


def test_delete_neutral_and_simulated_refresh_profile_switch(app):
    app.headed_var.set(True); app._begin_operation('delete')
    assert not app._preview_active and app.preview_workspace.source is None
    assert 'local dataset' in app.preview_workspace.canvas.itemcget(app.preview_workspace.text_item,'text')
    app._begin_operation('refresh'); sink = app._preview_sink()
    app._handle_progress_event(dict(phase='refresh_start',google_scholar_id='NEW',current_scholar=2,total_scholars=3))
    sink(dict(image=image_bytes(),url='old',google_scholar_id='OLD')); app._consume_preview()
    assert app.preview_workspace.source is None
    sink(dict(image=image_bytes(),url='new',google_scholar_id='NEW')); app._consume_preview()
    assert app.preview_workspace.url.get() == 'new'
    app._settle_operation('BLOCKED'); assert not app._preview_active


@pytest.mark.parametrize('size,scale', [('1366x768',1), ('1920x1080',1), ('800x600',1.25), ('620x460',1.5)])
def test_responsive_controls_and_no_overflow(app,size,scale):
    old = app.root.tk.call('tk','scaling')
    try:
        app.root.tk.call('tk','scaling',scale*96/72)
        app.root.geometry(size); app.root.update()
        assert app.main_canvas.xview() == (0.0,1.0)
        for button in (app.step1_btn,app.delete_btn,app.refresh_btn):
            assert button.winfo_ismapped() and button.winfo_width() >= button.winfo_reqwidth()
        assert app.preview_workspace.winfo_ismapped()
    finally:
        app.root.tk.call('tk','scaling',old)


def test_actual_chromium_visual_stream_is_offline_and_same_page():
    """All browser routes are fulfilled locally, before the only navigation."""
    from playwright.sync_api import sync_playwright
    frames = []; requests = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, channel='chrome')
        context = browser.new_context(viewport=dict(width=900,height=600))
        def serve(route):
            requests.append(route.request.url)
            route.fulfill(content_type='text/html', body='<html><body style="background:navy;color:white"><h1>OFFLINE PREVIEW FIXTURE</h1><p>No live Google Scholar access</p></body></html>')
        context.route('**/*',serve)
        page = context.new_page()
        page.goto('https://scholar.google.com/citations?user=OFFLINE_FIXTURE')
        preview = BrowserPreview(page, frames.append, 'OFFLINE_FIXTURE',interval=.25)
        try:
            preview.start()
            for i in range(8):
                page.evaluate('(i)=>document.body.style.background=i%2?"navy":"darkgreen"',i)
                page.wait_for_timeout(150)
            assert frames and all(f['google_scholar_id']=='OFFLINE_FIXTURE' for f in frames)
            assert len(context.pages)==1 and len(requests)==1
            assert Image.open(io.BytesIO(frames[-1]['image'])).width <= 1100
        finally:
            preview.close(); context.close(); browser.close()
