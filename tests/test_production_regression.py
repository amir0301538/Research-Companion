"""Targeted production integration checks. No batch refresh is executed."""
import json
import tkinter as tk
from copy import deepcopy
from types import SimpleNamespace
from unittest.mock import Mock, patch
import pytest
import gui_app
from run_scraper import execute_scraper_pipeline
from scholar_scraper.browser import ProfileData, ScraperError, _verify_profile_owner, parse_google_scholar_id
from scholar_scraper.reporting import load_existing_csvs
from scholar_scraper.validator import validate_dataset
from tests.test_gui_integration import make_profile_for_scholar_a, wait_for_gui_job
from tests.test_safe_deletion_and_resume import fixture_dataset


def test_production_launcher_ignores_environment_and_cwd(tmp_path, monkeypatch):
    monkeypatch.setenv('SCHOLAR_OUTPUT_DIR', str(tmp_path/'demo'))
    monkeypatch.chdir(tmp_path)
    root=Mock()
    with patch('gui_app.ScholarScraperGUI') as constructor:
        gui_app.create_production_app(root)
    constructor.assert_called_once_with(root,output_dir=gui_app.HERE/'output')
    assert not (tmp_path/'demo').exists()


def test_production_constructor_defaults_real_runner():
    import inspect
    assert inspect.signature(gui_app.ScholarScraperGUI).parameters['pipeline_runner'].default is None
    assert gui_app.execute_scraper_pipeline is execute_scraper_pipeline
    source=inspect.getsource(gui_app.main)
    assert 'create_production_app(root)' in source and 'environ' not in source


@pytest.mark.parametrize('query',['hl=en&user=7sdqH-UAAAAJ','user=7sdqH-UAAAAJ&hl=en','user=7sdqH-UAAAAJ'])
def test_query_order_and_owner(query):
    url='https://scholar.google.com/citations?'+query
    assert gui_app.validate_scholar_profile_url(url)=='7sdqH-UAAAAJ'
    data=ProfileData(requested_url=url,google_scholar_id='7sdqH-UAAAAJ')
    _verify_profile_owner(SimpleNamespace(url=url),data)
    assert data.loaded_url==url


def test_case_sensitive_owner_rejects_wrong_profile():
    data=ProfileData(requested_url='https://scholar.google.com/citations?user=AbC',google_scholar_id='AbC')
    assert parse_google_scholar_id(data.requested_url)=='AbC'
    with pytest.raises(ScraperError):
        _verify_profile_owner(SimpleNamespace(url='https://scholar.google.com/citations?user=abc'),data)


def test_wrong_fixture_stops_before_dataset_writes(tmp_path):
    wrong=make_profile_for_scholar_a()
    result=execute_scraper_pipeline(url='https://scholar.google.com/citations?user=7sdqH-UAAAAJ',output_dir=tmp_path,scrape_profile_fn=Mock(return_value=wrong))
    assert result.status=='ERROR'
    assert '7sdqH-UAAAAJ' in result.message and wrong.google_scholar_id in result.message
    assert not (tmp_path/'csv/scholars.csv').exists()
    assert not (tmp_path/'system/id_registry.json').exists()


def test_gui_real_pipeline_explicit_isolated_output(tmp_path):
    root=tk.Tk();root.withdraw()
    app=gui_app.ScholarScraperGUI(root,output_dir=tmp_path,show_dialogs=False)
    profile=make_profile_for_scholar_a()
    try:
        assert app.pipeline_runner is execute_scraper_pipeline
        assert app.output_dir==tmp_path.resolve()
        assert 'ISOLATED TEST DATA' in root.title()
        app.set_url(profile.requested_url)
        with patch('run_scraper.scrape_profile',return_value=profile) as browser:
            app.step1_btn.invoke();wait_for_gui_job(app,root)
        assert app.last_result.status=='SUCCESS', app.last_notification_text
        options=browser.call_args.kwargs
        assert options['persistent'] is True
        assert options['user_data_dir']==gui_app.HERE/'.chrome_profile'
        tables=load_existing_csvs(tmp_path)
        assert validate_dataset(tables)==[]
        payload=json.loads((tmp_path/'json/dataset.json').read_text(encoding='utf-8'))
        assert all(payload[k]==rows for k,rows in tables.items())
        ids=deepcopy(tables)
        with patch('run_scraper.scrape_profile',side_effect=AssertionError('existing scholar must not navigate')):
            app.step1_btn.invoke();wait_for_gui_job(app,root)
        assert app.last_result.status=='ALREADY_STORED'
        assert load_existing_csvs(tmp_path)==ids
    finally:app._on_close()


def test_gui_delete_lookup_confirm_cancel_and_shared_preservation(tmp_path):
    fixture_dataset(tmp_path)
    root=tk.Tk();root.withdraw()
    app=gui_app.ScholarScraperGUI(root,output_dir=tmp_path,show_dialogs=False,confirm_delete_fn=lambda *_:False)
    try:
        app.set_url('https://scholar.google.com/citations?user=A123')
        before=load_existing_csvs(tmp_path)
        app.delete_btn.invoke()
        assert app.status_var.get()=='Deletion Cancelled'
        assert load_existing_csvs(tmp_path)==before
        app.confirm_delete_fn=lambda title,body:'Internal scholar_id: 1' in body
        app.delete_btn.invoke();wait_for_gui_job(app,root)
        assert app.status_var.get()=='Scholar Deleted Successfully',app.last_notification_text
        tables=load_existing_csvs(tmp_path)
        assert [s['google_scholar_id'] for s in tables['SCHOLARS']]==['B123']
        assert {p['publication_id'] for p in tables['PUBLICATIONS']}=={'1','3'}
        assert validate_dataset(tables)==[]
        payload=json.loads((tmp_path/'json/dataset.json').read_text(encoding='utf-8'))
        assert all(payload[k]==rows for k,rows in tables.items())
        app.delete_btn.invoke()
        assert app.status_var.get()=='Scholar Not Found'
    finally:app._on_close()
