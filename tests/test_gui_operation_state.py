"""GUI-only operation state tests; no real refresh/backend batch is invoked."""
import tkinter as tk
from unittest.mock import Mock,patch
import pytest
from gui_app import ScholarScraperGUI
from run_scraper import PipelineResult

@pytest.fixture(scope='module')
def desktop():
    root=tk.Tk();root.withdraw()
    yield root
    root.destroy()

@pytest.fixture
def app(tmp_path,desktop):
    root=tk.Toplevel(desktop)
    gui=ScholarScraperGUI(root,output_dir=tmp_path,show_dialogs=False)
    root.geometry('940x740');root.update()
    yield gui
    gui.is_running=False;gui._on_close()

def geometry(app):
    app.root.update_idletasks()
    return tuple((w.winfo_y(),w.winfo_height()) for w in (app.status_panel,app.banner_lbl,app.progress_bar.master,app.log_panel))

def deletion():
    return dict(scholar=dict(scholar_name='Isolated offline scholar'),publications_removed=48,
      shared_publications_preserved=3,research_area_links_removed=4,orphan_areas_removed=1,
      hei_removed=False,details_removed=0,yearly_removed=0)

def report(status='COMPLETED'):
    return dict(status=status,total_scholars=3,profile_urls_available=3,successfully_refreshed=3,failed=0 if status=='COMPLETED' else 1,
                blocked=1 if status=='BLOCKED' else 0,skipped=0,changed_records=10)

@pytest.mark.parametrize('operation',['scrape','delete','refresh'])
def test_long_messages_and_values_keep_geometry(app,operation):
    before=geometry(app)
    app._begin_operation(operation)
    app._handle_progress_event(dict(phase='university_matched',status='Running '+('long '*100),
        researcher_name='Long researcher '*80,canonical_university='University '*80,
        message='University Matched Successfully\n'+('Original affiliation and details\n'*80)))
    assert geometry(app)==before
    # The approved UI now preserves the full text in a bounded scrollable widget.
    assert app.banner_message_var.get()==app.banner_lbl.get('1.0','end-1c')
    assert app.banner_message_var.get().count('Original affiliation')==80
    assert str(app.banner_lbl['state'])=='disabled'
    assert 'Original affiliation' in app.log_text.get('1.0','end')
    app._show_manual_cancel(True);assert geometry(app)==before
    if operation=='delete':app._handle_delete_done(deletion())
    elif operation=='refresh':app._handle_refresh_done(report())
    else:app._handle_done_event(PipelineResult(0,'SUCCESS','Complete\n'+('metadata\n'*90)))
    assert geometry(app)==before

@pytest.mark.parametrize('operation',['scrape','delete','refresh'])
def test_completion_stops_timer_and_restores_buttons(app,operation):
    app._begin_operation(operation)
    assert str(app.progress_bar['mode'])=='indeterminate'
    if operation=='scrape':app._handle_done_event(PipelineResult(0,'SUCCESS','Saved'))
    elif operation=='delete':app._handle_delete_done(deletion())
    else:app._handle_refresh_done(report())
    app.root.update()
    assert app.operation_state=='COMPLETED'
    assert app.status_val_lbl['fg']=='#15803D'
    assert str(app.progress_bar['mode'])=='determinate'
    assert app.progress_pct_var.get()==100 and app.progress_label_var.get()=='100%'
    assert not app.is_running and not app._accept_progress
    assert str(app.step1_btn['state'])==str(app.delete_btn['state'])==str(app.refresh_btn['state'])=='normal'
    after=app.progress_pct_var.get();app.root.update();assert app.progress_pct_var.get()==after

@pytest.mark.parametrize('status,blocked,state',[('ERROR',False,'FAILED'),('BLOCKED',True,'BLOCKED'),('MANUAL_CANCELLED',False,'CANCELLED'),('WARNING',False,'WARNING')])
def test_failed_blocked_cancelled_and_warning_never_show_success(app,status,blocked,state):
    app._begin_operation('scrape')
    app._handle_done_event(PipelineResult(2 if status!='WARNING' else 0,status,'Details',stopped_by_block=blocked))
    assert app.operation_state==state and app.progress_pct_var.get()<100
    assert str(app.progress_bar['mode'])=='determinate'

@pytest.mark.parametrize('kind',['delete','refresh','scrape'])
def test_reset_clears_every_previous_operation_field(app,kind):
    app.image_status_var.set('REAL');app.show_more_var.set('6');app.unique_var.set('100')
    app.refresh_failed_var.set('9');app._begin_operation(kind)
    assert app.image_status_var.get()==('N/A' if kind=='delete' else '—')
    assert app.show_more_var.get()==('N/A' if kind=='delete' else '—')
    assert app.unique_var.get()!='100' and app.refresh_failed_var.get()!='9'


def test_priority_terminal_event_bypasses_logs_and_old_progress(app):
    app._begin_operation('scrape');post=app._event_sink()
    for i in range(1000):app.event_queue.put(dict(type='log',text=f'Log {i}'))
    post(dict(type='done',result=PipelineResult(0,'SUCCESS','Saved')))
    post(dict(type='progress',data=dict(status='STALE',progress_pct=20)))
    app.process_pending_events()
    assert app.operation_state=='COMPLETED'
    assert app.status_val_lbl['fg']=='#15803D' and app.status_var.get()=='Completed Successfully'
    assert app.event_queue.qsize()>=800  # bounded tick, input/paint gets another turn
    app._begin_operation('delete')
    post(dict(type='delete_error',error='Old worker'))
    app.process_pending_events()
    assert app.operation_state=='RUNNING'


def test_dialog_runs_after_rendered_terminal_state(app):
    app.show_dialogs=True;observed=[]
    app._begin_operation('delete')
    def popup(*args,**kwargs):
        observed.append((app.progress_pct_var.get(),str(app.progress_bar['mode']),app.progress_label_var.get(),app.banner_lbl.winfo_height()))
    with patch('gui_app.messagebox.showinfo',side_effect=popup):
        app._handle_delete_done(deletion())
        assert observed==[]
        app.root.update()
    assert observed and observed[0][:3]==(100,'determinate','100%')


def test_old_popup_is_cancelled_when_new_operation_starts(app):
    app.show_dialogs=True;app._begin_operation('scrape')
    with patch('gui_app.messagebox.showinfo') as popup:
        app._handle_done_event(PipelineResult(0,'SUCCESS','Saved'))
        app._begin_operation('delete');app.root.update()
        popup.assert_not_called()


def test_scroll_position_and_log_review_remain_stable(app):
    app.root.geometry('620x460');app.root.update()
    app.main_canvas.yview_moveto(.3);app.root.update();before=app.main_canvas.yview()
    app._begin_operation('scrape')
    for i in range(10):app._set_banner('Long university details '+('text '*100))
    app.root.update();assert app.main_canvas.yview()==before
    app._append_logs([f'line {i}' for i in range(100)])
    app.log_text.yview_moveto(0);app.root.update();old=app.log_text.yview()[0]
    app.append_log('latest line');app.root.update()
    assert app.log_text.yview()[0]==old


def test_simulated_refresh_partial_failure_is_not_full_success(app):
    app._begin_operation('refresh')
    app._handle_progress_event(dict(current_scholar=2,total_scholars=3,progress_pct=33.3,successful_refreshes=1,failed_refreshes=0))
    assert str(app.progress_bar['mode'])=='determinate' and app.progress_pct_var.get()==33.3
    app._handle_refresh_done(report('COMPLETED_WITH_ERRORS'))
    assert app.operation_state=='WARNING' and app.progress_pct_var.get()<100
    assert app.refresh_failed_var.get()=='1'
    assert app.refresh_current_var.get().endswith(' / 3')


def test_exception_and_deletion_failure_cleanup(app):
    app._begin_operation('delete');app._handle_delete_error('File locked')
    assert app.operation_state=='FAILED' and app.progress_label_var.get()!='Working…'
    app._begin_operation('scrape');app._handle_exception_event('Browser error')
    assert app.operation_state=='FAILED' and str(app.step1_btn['state'])=='normal'
