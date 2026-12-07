"""Targeted local-media tests: no scraper, dataset or network operations."""
import time
from types import SimpleNamespace
import tkinter as tk
import pytest
from gui_video import GuidePlayer, RATES, guide_path


def pump(root, seconds=.25):
    end=time.monotonic()+seconds
    while time.monotonic()<end:
        root.update()
        time.sleep(.015)


@pytest.fixture
def video():
    root=tk.Tk()
    root.title('ISOLATED VIDEO CONTROL TEST')
    root.geometry('1040x720')
    entry=tk.Entry(root)
    entry.pack(fill='x')
    canvas=tk.Canvas(root)
    canvas.pack(fill='both',expand=True)
    player=GuidePlayer(canvas,lambda:player.close())
    player.play(guide_path())
    pump(root,1.5)
    assert player.player.get_length()>0
    yield root,player,entry
    player.close()
    root.destroy()


def test_transport_and_paused_seek(video):
    root,p,_=video
    assert p.player.is_playing() and p.play_btn.icon=='pause'
    p.toggle();pump(root)
    assert not p.player.is_playing() and p.play_btn.icon=='play'
    p.seek.set(400);p.seek_to();pump(root,.4)
    assert .38<p.player.get_position()<.42
    assert not p.player.is_playing()
    # Dragging previews position without fighting engine updates.
    position=p.player.get_position()
    p.seek.dragging=True;p._seek_drag(600,False);pump(root)
    assert abs(p.player.get_position()-position)<.01
    p.seek.dragging=False;p.seek.set(600);p._seek_drag(600,True);pump(root)
    assert p.player.get_position()>.58
    p.toggle();pump(root)
    assert p.player.is_playing()
    p.stop();pump(root)
    assert not p.player.is_playing()


def test_volume_hover_mute_and_restoration(video):
    root,p,_=video
    p.show_volume();pump(root)
    assert p.volume.winfo_ismapped()
    p.volume.dragging=True;p._hide_volume()
    assert p.volume.winfo_ismapped()
    p.volume.dragging=False
    p.set_volume(32);pump(root)
    assert p.player.audio_get_volume()==32
    p.mute();pump(root)
    assert p.player.audio_get_mute()==1 and p.mute_btn.icon=='muted'
    p.mute();pump(root)
    assert p.player.audio_get_mute()==0 and p.player.audio_get_volume()==32
    p.set_volume(0);p.mute();pump(root)
    assert p.player.audio_get_volume()==32 and not p.player.audio_get_mute()
    p._hide_volume()
    assert not p.volume.winfo_ismapped()


def test_all_requested_rates_and_real_clock_progress(video):
    root,p,_=video
    assert len(RATES)==12
    for rate in RATES:
        before=p.player.get_time()
        assert p.set_rate(rate)
        assert p.player.get_rate()==pytest.approx(rate)
        assert abs(p.player.get_time()-before)<750
    observed={}
    for rate in (1,2,3):
        assert p.set_rate(rate)
        pump(root,.6)
        before=p.player.get_time();start=time.monotonic()
        pump(root,1.4)
        observed[rate]=(p.player.get_time()-before)/1000/(time.monotonic()-start)
        assert observed[rate]==pytest.approx(rate,abs=.65)
    print('Actual media-clock/wall-clock rates:',observed)


def test_fullscreen_same_native_handle_and_session(video):
    root,p,_=video
    p.set_rate(2);p.set_volume(41);p.toggle();pump(root)
    handle=p.host.winfo_id();instance=p.player;position=p.player.get_position()
    for _ in range(2):
        p.toggle_fullscreen();pump(root)
        assert p.fullscreen and p.host.winfo_id()==handle and p.player is instance
        p._key(SimpleNamespace(keysym='Escape'));pump(root)
        assert not p.fullscreen and p.host.winfo_id()==handle
        assert p.player.get_position()==pytest.approx(position,abs=.01)
        assert p.player.get_rate()==2 and p.player.audio_get_volume()==41
        assert not p.player.is_playing()


def test_scoped_keys_and_narrow_geometry(video):
    root,p,entry=video
    for size in ('1040x720','480x600','800x650'):
        root.geometry(size);pump(root)
        assert p.close_btn.winfo_ismapped() and p.full_btn.winfo_ismapped()
        assert p.close_btn.winfo_x()+p.close_btn.winfo_width()<=p.row.winfo_width()
        assert p.time_label.winfo_x()+p.time_label.winfo_width()<=p.full_btn.winfo_x()
    assert p.tag not in entry.bindtags()
    entry.focus_force();entry.event_generate('<KeyPress-k>');pump(root)
    assert p.player.is_playing()
    p._key(SimpleNamespace(keysym='k'));pump(root)
    assert not p.player.is_playing()
    p._key(SimpleNamespace(keysym='Right'));pump(root)
    assert p.player.get_time()>4000
    p._key(SimpleNamespace(keysym='Down'));pump(root)
    assert p.player.audio_get_volume()==65


def test_switch_cleanup_and_menu(video):
    root,p,_=video
    assert p.menu.index('end')>=14
    p.show_volume();p._defer_volume_hide()
    p.toggle_fullscreen();pump(root)
    p.close();pump(root)
    assert not p.fullscreen
    assert p.player is p.media is p.instance is None
    assert p.timer is p.volume_timer is None
    assert not p.shell.winfo_ismapped()
