"""Offline GUI layout, direct-network and fixed persistent-session regressions."""
import inspect
import threading
import time
import tkinter as tk
from types import SimpleNamespace
from unittest.mock import Mock, patch
import pytest
from gui_app import ScholarScraperGUI, HERE
from run_scraper import PipelineResult, parse_args
from scholar_scraper import browser
from tests.test_gui_integration import make_profile_for_scholar_a, wait_for_gui_job

@pytest.fixture(scope="module")
def desktop():
    root=tk.Tk()
    root.withdraw()
    yield root
    root.destroy()

@pytest.fixture
def ui(tmp_path, desktop):
    root=tk.Toplevel(desktop)
    app=ScholarScraperGUI(root,output_dir=tmp_path,show_dialogs=False)
    root.update()
    yield root,app
    app.is_running=False
    app._on_close()

def texts(widget):
    result=[]
    for child in widget.winfo_children():
        try:result.append(str(child.cget('text')))
        except tk.TclError:pass
        result+=texts(child)
    return result

def test_removed_controls_default_export_and_remaining_options(ui):
    root,app=ui
    labels=texts(root)
    assert 'Show Browser Window' in labels and 'Manual Verification Mode' in labels
    assert not any('Proxy' in t or 'Direct Connection' in t or 'Persistent Chrome' in t for t in labels)
    assert not hasattr(app,'persistent_var') and not hasattr(app,'set_proxy')
    assert app.export_format_var.get()=='CSV'
    app.export_format_var.set('JSON');assert app.export_format_var.get()=='JSON'

@pytest.mark.parametrize('manual,visible,expected',[(False,False,False),(False,True,True),(True,False,True),(True,True,True)])
def test_worker_fixed_profile_options_and_responsiveness(ui,manual,visible,expected):
    root,app=ui
    received={};gate=threading.Event()
    def runner(**kw):
        received.update(kw);gate.wait(2)
        return PipelineResult(2,'BLOCKED','HTTP 429',stopped_by_block=True)
    app.pipeline_runner=runner
    app.set_url(make_profile_for_scholar_a().requested_url)
    app.manual_var.set(manual);app.headed_var.set(visible)
    assert app.start_step1_profile_scraping()
    pulse=[];root.after(1,lambda:pulse.append(True))
    for _ in range(5):root.update();time.sleep(.01)
    assert pulse and app.is_running
    assert received['persistent'] is True and received['user_data_dir']==HERE/'.chrome_profile'
    assert received['headed']==expected and received['manual']==manual
    assert 'proxy_url' not in received
    assert str(app.delete_btn['state'])=='disabled'
    gate.set();wait_for_gui_job(app,root)
    assert app.progress_pct_var.get()==0
    assert str(app.delete_btn['state'])=='normal'

def test_manual_option_prevents_headless_conflict(ui):
    _,app=ui;app.manual_check.invoke()
    assert app.manual_var.get() and not app.headed_var.get()
    assert str(app.headed_check['state'])=='normal'

@pytest.mark.parametrize('size',['940x740','1366x768','1920x1080','620x460'])
def test_resize_scrollbar_actions_and_no_horizontal_overflow(ui,size):
    root,app=ui;root.geometry(size);root.update()
    assert app.main_scrollbar.winfo_ismapped()
    assert all(b.winfo_ismapped() for b in (app.step1_btn,app.delete_btn,app.refresh_btn))
    assert abs(app.content.winfo_width()-app.main_canvas.winfo_width())<=2
    assert app.main_canvas.xview()==(0.0,1.0)
    assert app.step1_btn.grid_info()['row']==app.refresh_btn.grid_info()['row']==0
    if size=='620x460':
        before=app.main_canvas.yview()[0]
        app._mousewheel(SimpleNamespace(widget=app.content,delta=-120));root.update()
        assert app.main_canvas.yview()[0]>before
        before=app.main_canvas.yview()
        app._mousewheel(SimpleNamespace(widget=app.log_text,delta=-120))
        assert app.main_canvas.yview()==before

def test_counts_unknown_progress_and_warning(ui):
    _,app=ui
    app._set_buttons_enabled(False)
    assert str(app.progress_bar['mode'])=='indeterminate'
    app._handle_progress_event(dict(phase='step1_expanding',publications_found=29,show_more_clicks=1,progress_pct=30))
    assert app.pubs_found_var.get()=='29' and app.show_more_var.get()=='1'
    assert str(app.progress_bar['mode'])=='indeterminate'
    counts=dict(displayed_rows=29,raw_extracted=29,unique_linked=28,confirmed_duplicates=0,unresolved=1)
    app._handle_done_event(PipelineResult(0,'WARNING','Review required',publication_counts=counts))
    assert app.unique_var.get()=='28' and app.unresolved_var.get()=='1'
    assert app.progress_pct_var.get()<100

def test_refresh_uses_same_fixed_profile(ui):
    root,app=ui;app.confirm_refresh_fn=lambda *_:True
    ready=[dict(scholar_id='1',google_scholar_id='A',scholar_name='A',url='https://scholar.google.com/citations?user=A')]
    with patch('gui_app.stored_profiles',return_value=(ready,[])),patch('gui_app.refresh_all') as run:
        run.return_value=dict(status='COMPLETED',successfully_refreshed=1,failed=0,blocked=0,skipped=0,changed_records=0)
        assert app.start_refresh_all_scholars()
        wait_for_gui_job(app,root)
        assert run.call_args.kwargs['persistent'] is True
        assert run.call_args.kwargs['user_data_dir']==HERE/'.chrome_profile'

def test_delete_existing_callback_and_confirmation(ui):
    _,app=ui;app.confirm_delete_fn=lambda *_:False
    app.set_url(make_profile_for_scholar_a().requested_url)
    with patch('gui_app.preview_deletion',return_value=None),patch('gui_app.delete_scholar') as deletion:
        app.delete_btn.invoke();deletion.assert_not_called()

@pytest.mark.parametrize('persistent',[False,True])
def test_direct_launch_filters_environment_without_mutating_it(tmp_path,persistent,monkeypatch):
    monkeypatch.setenv('HTTPS_PROXY','http://example.invalid:80')
    data=browser.ProfileData(requested_url='https://scholar.google.com/citations?user=A')
    pw=Mock()
    if persistent: browser._launch_persistent(pw,tmp_path/'.chrome_profile',False,'chrome',data,1000)
    else: browser._launch(pw,True,'chrome',data)
    args=(pw.chromium.launch_persistent_context if persistent else pw.chromium.launch).call_args.kwargs
    assert args['args']==['--no-proxy-server'] and 'proxy' not in args
    assert 'HTTPS_PROXY' not in args['env']
    import os
    assert os.environ['HTTPS_PROXY']=='http://example.invalid:80'

@pytest.mark.parametrize('code',['ERR_NAME_NOT_RESOLVED','ERR_CONNECTION_TIMED_OUT','ERR_PROXY_CONNECTION_FAILED'])
def test_general_network_diagnostics_retained(code):
    diag=browser.BrowserConnectionDiagnostics()
    exc=browser.classify_navigation_error(Exception(code),'https://scholar.google.com',diagnostics=diag)
    assert isinstance(exc,browser.NetworkConnectionError)
    assert diag.failure_category=='network'

def test_optional_proxy_api_and_cli_removed():
    import run_scraper
    for function in (browser.scrape_profile,browser._launch,browser._launch_persistent,run_scraper.execute_scraper_pipeline):
        assert 'proxy_url' not in inspect.signature(function).parameters
    assert not hasattr(browser,'validate_proxy_config')
    with patch('sys.argv',['run_scraper.py','--proxy','http://example.invalid:80']),pytest.raises(SystemExit):parse_args()

@pytest.mark.parametrize("scale",[1.25,1.5])
def test_dpi_font_scaling_layout(tmp_path,desktop,scale):
    old=desktop.tk.call("tk","scaling")
    root=tk.Toplevel(desktop)
    try:
        root.tk.call("tk","scaling",scale*96/72)
        app=ScholarScraperGUI(root,output_dir=tmp_path,show_dialogs=False)
        root.geometry("620x460");root.update()
        assert app.main_canvas.xview()==(0.0,1.0)
        for button in (app.step1_btn,app.delete_btn,app.refresh_btn):
            assert button.winfo_width()>=button.winfo_reqwidth()
        app._on_close()
    finally:
        desktop.tk.call("tk","scaling",old)
        if root.winfo_exists():root.destroy()
