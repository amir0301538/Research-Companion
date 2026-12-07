"""Approved design regressions. All data and GUI operations are isolated/offline."""
import io
import tkinter as tk
from types import SimpleNamespace
from unittest.mock import patch
import pytest
from PIL import Image
from gui_app import ScholarScraperGUI
from gui_style import AccentButton, BLUE, RED
from tests.test_gui_redesign import texts


@pytest.fixture(scope='module')
def desktop():
    root=tk.Tk();root.withdraw()
    yield root
    root.destroy()


@pytest.fixture
def app(tmp_path,desktop):
    root=tk.Toplevel(desktop)
    gui=ScholarScraperGUI(root,output_dir=tmp_path,show_dialogs=False)
    root.geometry('1200x690');root.update()
    yield gui
    gui.is_running=False;gui._on_close()


def test_branding_and_catalog_unchanged(app):
    from scholar_scraper.university_catalog import UNIVERSITIES
    labels=texts(app.root)
    assert 'Research Companion' in labels and 'Google Scholar Research Scraper' in labels
    assert not any('Selected 11 Target Universities' in x for x in labels)
    assert len(UNIVERSITIES)==11
    assert app.root.title().startswith('ISOLATED TEST DATA')


def test_id_beside_url_and_control_separators(app):
    assert app.scholar_id_badge['bg']=='#E2E8F0'
    app.set_url('https://scholar.google.com/citations?hl=en&user=CaseSensitive-ID')
    app.root.update()
    assert app.scholar_id_badge_var.get()=='Scholar ID: CaseSensitive-ID'
    assert app.identity_group.master==app.url_entry.master
    assert app.identity_group.winfo_x()>app.url_entry.winfo_x()
    assert len(app.group_dividers)==2
    assert app.export_format_var.get()=='CSV'
    app.export_controls[1].invoke();assert app.export_format_var.get()=='JSON'


def test_full_status_text_readonly_independent_scroll_and_geometry(app):
    before=(app.status_panel.winfo_height(),app.log_panel.winfo_y())
    app.main_canvas.yview_moveto(.2);app.root.update();main=app.main_canvas.yview()
    message='\n'.join(f'Diagnostic line {i}: complete preserved information' for i in range(100))
    app._set_banner(message,'success');app.root.update()
    assert app.banner_lbl.get('1.0','end-1c')==message
    assert str(app.banner_lbl['state'])=='disabled'
    assert app.status_scrollbar.winfo_ismapped()
    app.banner_lbl.yview_moveto(1);assert app.banner_lbl.yview()[0]>0
    assert app.main_canvas.yview()==main
    assert (app.status_panel.winfo_height(),app.log_panel.winfo_y())==before
    app.banner_lbl.insert('end','ILLEGAL');assert app.banner_lbl.get('1.0','end-1c')==message
    app._set_banner('New major status','warning');assert app.banner_lbl.yview()[0]==0


def test_outline_cancel_buttons_and_real_enabled_states(app):
    assert isinstance(app.cancel_manual_btn,AccentButton)
    assert app.cancel_manual_btn.accent==BLUE and app.stop_refresh_btn.accent==RED
    assert app.cancel_manual_btn.master==app.stop_refresh_btn.master
    assert app.cancel_manual_btn.master.master==app.status_panel
    assert app.cancel_manual_btn.grid_info()['padx']!=app.stop_refresh_btn.grid_info()['padx']
    assert str(app.cancel_manual_btn['state'])==str(app.stop_refresh_btn['state'])=='disabled'
    app._begin_operation('scrape');app._handle_progress_event(dict(phase='manual_verification_required'))
    assert str(app.cancel_manual_btn['state'])=='normal'
    app._settle_operation('CANCELLED')
    assert str(app.cancel_manual_btn['state'])==str(app.stop_refresh_btn['state'])=='disabled'
    app._begin_operation('refresh')  # GUI state only, never the batch callback
    assert str(app.stop_refresh_btn['state'])=='normal'
    app._settle_operation('COMPLETED');assert str(app.stop_refresh_btn['state'])=='disabled'


def test_preview_uses_width_and_retains_original_during_resize(app):
    stream=io.BytesIO();Image.new('RGB',(1280,900),'navy').save(stream,format='JPEG',quality=85)
    app.headed_var.set(True);app._begin_operation('scrape')
    app.preview_workspace.frame(dict(image=stream.getvalue(),url='OFFLINE SIZING FIXTURE'))
    app.root.update();view=app.preview_workspace;original=view.source
    assert original.size==(1280,900)
    assert view.photo.width()>=view.canvas.winfo_width()*.95
    assert abs(view.photo.width()/view.photo.height()-1280/900)<.01
    app.root.geometry('1366x768');app.root.update();view._draw()
    assert view.source is original and original.size==(1280,900)
    assert view.photo.width()>=view.canvas.winfo_width()*.95
    assert abs(view.photo.width()/view.photo.height()-1280/900)<.01


def test_mousewheel_regions_and_full_long_value_tooltips(app):
    app._set_banner('status\n'*100)
    main=app.main_canvas.yview()
    app._mousewheel(SimpleNamespace(widget=app.banner_lbl,delta=-120))
    assert app.main_canvas.yview()==main
    app._mousewheel(SimpleNamespace(widget=app.log_text,delta=-120))
    assert app.main_canvas.yview()==main
    app.university_var.set('Lahore University of Management Sciences')
    assert any(t.text=='Lahore University of Management Sciences' for t in app.tooltips)
    assert app.university_var.get().endswith('Sciences')
