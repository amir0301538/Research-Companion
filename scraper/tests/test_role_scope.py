import csv
import hashlib
import json
import os
import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import patch
from types import SimpleNamespace

import schema_server
from run_scraper import execute_scraper_pipeline
from scholar_scraper.browser import ProfileData

URL='https://scholar.google.com/citations?user=abcdefghijkl'

def fixture(affiliation):
    return ProfileData(requested_url=URL,google_scholar_id='abcdefghijkl',loaded_url=URL,
        header={'scholar_name':'Example Scholar','affiliation_text':affiliation},
        metrics={'Citations':{'All':'5'},'h-index':{'All':'1'}},listing_complete=True, final_row_count=1,
        publications=[{'title':'Example publication','year':'2025','authors':'Example Scholar','venue':'Example journal','citations':'5'}])

class CollectionScope(unittest.TestCase):
    def test_outside_target_blocked_for_admin_allowed_for_user(self):
        with tempfile.TemporaryDirectory() as t, patch.dict(os.environ,{'RC_OUTPUT_DIR':str(Path(t)/'admin')}):
            calls=[]
            def fake(url,**kwargs):
                calls.append(kwargs)
                return fixture('Outside Example University')
            admin_root=Path(t)/'admin'; user_root=Path(t)/'user'
            admin=execute_scraper_pipeline(url=URL,output_dir=admin_root,scrape_profile_fn=fake)
            self.assertEqual(admin.status,'UNIVERSITY_OUTSIDE_TARGET')
            self.assertFalse((admin_root/'csv/scholars.csv').exists())
            user=execute_scraper_pipeline(url=URL,output_dir=user_root,scrape_profile_fn=fake,restrict_universities=False)
            self.assertEqual(user.exit_code,0,user.message)
            self.assertFalse(calls[1]['restrict_universities'])
            with (user_root/'csv/heis.csv').open(encoding='utf-8') as f:
                row=next(csv.DictReader(f))
                self.assertEqual(row['hei_name'],'Outside Example University')
                self.assertEqual(row['target_university'],'0')
            with (user_root/'csv/publications.csv').open(encoding='utf-8') as f:
                self.assertEqual(len(list(csv.DictReader(f))),1)
            self.assertTrue((user_root/'json/dataset.json').exists())

    def test_missing_affiliation_exports_without_invented_university(self):
        with tempfile.TemporaryDirectory() as t:
            result=execute_scraper_pipeline(url=URL,output_dir=Path(t),scrape_profile_fn=lambda *a,**kw:fixture(''),restrict_universities=False)
            self.assertEqual(result.exit_code,0,result.message)
            with (Path(t)/'csv/scholars.csv').open(encoding='utf-8') as f:
                self.assertEqual(next(csv.DictReader(f))['hei_id'],'')

    def test_target_university_remains_allowed_for_admin(self):
        with tempfile.TemporaryDirectory() as t:
            result=execute_scraper_pipeline(url=URL,output_dir=Path(t),scrape_profile_fn=lambda *a,**kw:fixture('Air University Islamabad'))
            self.assertEqual(result.exit_code,0,result.message)
            with (Path(t)/'csv/heis.csv').open(encoding='utf-8') as f:
                self.assertEqual(next(csv.DictReader(f))['target_university'],'1')

    def test_worker_derives_scope_from_authenticated_role_and_ignores_request(self):
        with tempfile.TemporaryDirectory() as t:
            root=Path(t)
            result=SimpleNamespace(status='SUCCESS',message='done',exit_code=0,researcher_name='Example',publications_found=1,publications_processed=1)
            with patch.object(schema_server,'OUT',root),patch.object(schema_server,'pending',root/'pending.json'),patch('run_scraper.execute_scraper_pipeline',return_value=result) as run:
                for owner,admin in [('scholar:1',False),('scholar:2',False),('admin:1',True)]:
                    schema_server.start({'operation':'scrape','url':URL,'format':'CSV','restrict_universities':not admin},owner,admin)
                    deadline=time.monotonic()+5
                    while schema_server.state['running'] and time.monotonic()<deadline:time.sleep(.01)
                    self.assertFalse(schema_server.state['running'])
                    kw=run.call_args.kwargs
                    self.assertEqual(kw['restrict_universities'],admin)
                    self.assertEqual(kw['output_dir'],schema_server.export_root(owner,admin))
                self.assertNotEqual(schema_server.export_root('scholar:1',False),schema_server.export_root('scholar:2',False))
                self.assertNotEqual(schema_server.export_root('scholar:1',False),schema_server.export_root('admin:1',True))
                self.assertEqual(schema_server.export_root('admin:1',True),root)
