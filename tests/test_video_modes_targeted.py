import tkinter as tk,time
from pathlib import Path
from unittest.mock import patch
from gui_app import ScholarScraperGUI
from run_scraper import PipelineResult
import pytest

@pytest.fixture
def app(tmp_path):
 root=tk.Tk();root.withdraw();a=ScholarScraperGUI(root,output_dir=tmp_path,show_dialogs=False)
 yield a
 a.is_running=False;a._on_close()

@pytest.mark.parametrize('preview,manual',[(False,False),(True,False),(False,True),(True,True)])
def test_modes(app,preview,manual):
 received={}
 def runner(**kw):received.update(kw);return PipelineResult(2,'BLOCKED','offline')
 app.pipeline_runner=runner;app.headed_var.set(preview);app.manual_var.set(manual);app._browser_options_changed()
 assert app.headed_var.get()==preview
 app.set_url('https://scholar.google.com/citations?user=TEST_MODE')
 assert app.start_step1_profile_scraping()
 for _ in range(100):
  app.root.update();app.process_pending_events()
  if not app.is_running:break
  time.sleep(.01)
 assert received['headed']==(preview or manual) and received['persistent'] is True
 assert ('preview_callback' in received)==preview

def test_wrapped_alignment(app):
 app.root.deiconify()
 for size in ('1280x760','1000x700','700x600','1280x760','1000x700'):
  app.root.geometry(size);app.root.update()
  if app.actions.grid_info()['row']!=0:assert app.export_group.grid_info()['sticky']=='w' or app.export_group.grid_info()['sticky']=='ew'
  assert app.main_canvas.xview()==(0.,1.)

def test_video_controls_and_release(app):
 p=app.preview_workspace;p.show_guide();app.root.deiconify()
 for _ in range(25):app.root.update();time.sleep(.1)
 assert p.mode=='guide' and p.video.player.get_length()>0
 assert p.video.player.get_time()>0 and p.video.player.audio_get_track_count()>1
 p.video.toggle();time.sleep(.2);assert not p.video.player.is_playing()
 p.video.toggle();time.sleep(.2);assert p.video.player.is_playing()
 p.video.volume.set(30);p.video.set_volume(30);app.root.update();assert p.video.player.audio_get_volume()==30
 p.video.mute();time.sleep(.15);assert p.video.player.audio_get_mute()==1
 p.video.mute();time.sleep(.15);assert p.video.player.audio_get_mute()==0
 p.video.seek.set(500);p.video.seek_to();time.sleep(.3);assert p.video.player.get_position()>.4
 p.video.stop();assert not p.video.player.is_playing()
 p.video.toggle();time.sleep(.3)
 app.headed_var.set(False);app._begin_operation('scrape');assert p.mode=='guide'
 app.headed_var.set(True);app._begin_operation('scrape');assert p.mode=='live' and p.video.player is None
 p.idle()
 with patch('gui_preview.guide_path',side_effect=ValueError('Missing video')):p.show_guide()
 assert p.mode=='idle' and 'Missing video' in p.canvas.itemcget(p.text_item,'text')
