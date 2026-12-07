"""Embedded libVLC guide player with focus-scoped, canvas-drawn controls."""
from pathlib import Path
import tkinter as tk

BG = '#171B23'
FG = '#F4F7FC'
BLUE = '#2878FF'
RATES = (.25, .5, .75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3)


def guide_path():
    folder = Path(__file__).resolve().parent / 'Video'
    files = sorted(p for p in folder.glob('*')
                   if p.suffix.lower() in {'.mp4', '.mkv', '.mov', '.avi', '.webm', '.m4v'})
    if len(files) != 1:
        raise ValueError('Guide video missing in Video/.' if not files else
                         'Multiple guide videos found in Video/. Keep one intended guide video.')
    return files[0]


def clock(ms):
    seconds = max(0, int(ms) // 1000)
    return f'{seconds//60:02}:{seconds%60:02}'


class IconButton(tk.Canvas):
    """Small flat vector icon; remains keyboard focusable without font glyph dependencies."""
    def __init__(self, parent, icon, command, hint):
        super().__init__(parent, width=34, height=34, bg=BG, highlightthickness=0,
                         takefocus=True, cursor='hand2')
        self.icon, self.command = icon, command
        self.hint = hint
        self.bind('<Configure>', lambda _: self.draw())
        self.bind('<Enter>', lambda _: self.configure(bg='#303949'))
        self.bind('<Leave>', lambda _: self.configure(bg=BG))
        self.bind('<Button-1>', lambda _: self.invoke())
        self.bind('<Return>', lambda _: self.invoke())
        self.bind('<FocusIn>', lambda _: self.configure(bg='#303949'))
        self.bind('<FocusOut>', lambda _: self.configure(bg=BG))
        self.draw()

    def invoke(self):
        self.focus_set()
        self.command()

    def draw(self, icon=None):
        if icon:
            self.icon = icon
        self.delete('all')
        line = lambda *p: self.create_line(*p, fill=FG, width=2, capstyle='round')
        if self.icon == 'play':
            self.create_polygon(12, 8, 26, 17, 12, 26, fill=FG)
        elif self.icon == 'pause':
            for x in (11, 21): self.create_rectangle(x, 9, x+4, 25, fill=FG, outline='')
        elif self.icon == 'stop':
            self.create_rectangle(11, 11, 24, 24, fill=FG, outline='')
        elif self.icon in ('volume', 'muted'):
            self.create_polygon(7, 14, 12, 14, 18, 9, 18, 26, 12, 21, 7, 21, fill=FG)
            if self.icon == 'muted':
                line(22, 13, 29, 22); line(29, 13, 22, 22)
            else:
                self.create_arc(11, 5, 31, 30, start=-60, extent=120, outline=FG, width=2, style='arc')
        elif self.icon == 'settings':
            self.create_oval(10, 10, 25, 25, outline=FG, width=2)
            self.create_oval(15, 15, 20, 20, outline=FG, width=2)
            for a,b,c,d in ((17,6,17,10),(17,25,17,29),(6,17,10,17),(25,17,29,17),
                            (9,9,12,12),(23,23,26,26),(9,26,12,23),(23,12,26,9)): line(a,b,c,d)
        elif self.icon == 'fullscreen':
            for p in ((8,14,8,8,14,8),(21,8,27,8,27,14),
                      (8,21,8,27,14,27),(21,27,27,27,27,21)): line(*p)
        elif self.icon == 'close':
            line(10, 10, 25, 25); line(25, 10, 10, 25)


class MediaSlider(tk.Canvas):
    def __init__(self, parent, command, maximum=1000, width=100, height=22):
        super().__init__(parent, width=width, height=height, bg=BG,
                         highlightthickness=0, takefocus=True, cursor='hand2')
        self.maximum, self.value, self.command = maximum, 0, command
        self.dragging = False
        self.hover_text = ''
        self.bind('<Configure>', lambda _: self.draw())
        self.bind('<Button-1>', self.press)
        self.bind('<B1-Motion>', self.move)
        self.bind('<ButtonRelease-1>', self.release)
        self.bind('<Motion>', self.hover)
        self.bind('<Leave>', self.leave)

    def get(self):
        return self.value

    def set(self, value):
        self.value = max(0, min(self.maximum, float(value)))
        self.draw()

    def at(self, event):
        return max(0, min(self.maximum, (event.x-8)/max(1, self.winfo_width()-16)*self.maximum))

    def press(self, event):
        self.focus_set()
        self.dragging = True
        self.set(self.at(event))
        self.command(self.value, False)

    def move(self, event):
        self.set(self.at(event))
        self.command(self.value, False)

    def release(self, event):
        self.set(self.at(event))
        self.dragging = False
        self.command(self.value, True)

    def hover(self, event):
        if hasattr(self, 'duration') and self.duration > 0:
            self.hover_text = clock(self.at(event)/self.maximum*self.duration)
            self.draw()

    def leave(self, _):
        self.hover_text = ''
        self.draw()

    def draw(self):
        self.delete('all')
        w, h = max(18, self.winfo_width()), self.winfo_height()
        y = h-6 if hasattr(self, 'duration') else h//2
        x = 8+(w-16)*self.value/self.maximum
        self.create_line(8,y,w-8,y,fill='#4B5362',width=4,capstyle='round')
        self.create_line(8,y,x,y,fill=BLUE,width=4,capstyle='round')
        self.create_oval(x-4,y-4,x+4,y+4,fill=FG,outline='')
        if self.hover_text:
            self.create_text(min(w-25,max(25,x)),5,text=self.hover_text,fill=FG,font=('Segoe UI',8))


class GuidePlayer:
    """One persistent native video target; controls stay below it for reliable layering."""
    def __init__(self, canvas, on_close):
        self.canvas, self.on_close = canvas, on_close
        self.instance = self.player = self.media = None
        self.timer = self.volume_timer = None
        self.fullscreen = False
        self.last_volume, self.muted = 70, False
        self.rate = tk.DoubleVar(value=1)
        self.speed_text = tk.StringVar(value='1x')
        self.shell = tk.Frame(canvas, bg='black', takefocus=True)
        self.host = tk.Frame(self.shell, bg='black')
        self.controls = tk.Frame(self.shell, bg=BG, height=76)
        self.controls.pack(side='bottom', fill='x')
        self.controls.pack_propagate(False)
        self.host.pack(side='top', fill='both', expand=True)
        self.seek = MediaSlider(self.controls, self._seek_drag, height=24)
        self.seek.duration = 0
        self.seek.pack(fill='x', padx=8)
        self.row = tk.Frame(self.controls, bg=BG)
        self.row.pack(fill='x', padx=10, pady=(2,8))
        self.play_btn = IconButton(self.row, 'play', self.toggle, 'Play / Pause (Space or K)')
        self.play_btn.pack(side='left')
        self.stop_btn = IconButton(self.row, 'stop', self.stop, 'Stop')
        self.stop_btn.pack(side='left', padx=(2,4))
        self.volume_group = tk.Frame(self.row, bg=BG, width=120, height=34)
        self.volume_group.pack(side='left')
        self.volume_group.pack_propagate(False)
        self.mute_btn = IconButton(self.volume_group, 'volume', self.mute, 'Mute / Unmute (M)')
        self.mute_btn.pack(side='left')
        self.volume = MediaSlider(self.volume_group, self._volume_drag, maximum=100, width=78)
        self.volume.set(70)
        self.time = tk.StringVar(value='00:00 / --:--')
        self.time_label = tk.Label(self.row,textvariable=self.time,bg=BG,fg=FG,font=('Segoe UI',10))
        self.time_label.pack(side='left',padx=6)
        self.close_btn = IconButton(self.row,'close',on_close,'Return to Preview')
        self.close_btn.pack(side='right',padx=(6,0))
        self.full_btn = IconButton(self.row,'fullscreen',self.toggle_fullscreen,'Fullscreen (F); Escape to return')
        self.full_btn.pack(side='right',padx=3)
        self.settings_btn = IconButton(self.row,'settings',self.show_settings,'Playback speed')
        self.settings_btn.pack(side='right',padx=3)
        self.speed_label = tk.Label(self.row,textvariable=self.speed_text,bg=BG,fg=FG,font=('Segoe UI',10,'bold'))
        self.speed_label.pack(side='right',padx=3)
        self.menu = tk.Menu(self.shell,tearoff=False,bg='#252B36',fg=FG,
                            activebackground=BLUE,activeforeground=FG,selectcolor=BLUE,
                            font=('Segoe UI',10),borderwidth=0)
        self.menu.add_command(label='Playback speed',state='disabled')
        self.menu.add_separator()
        for speed in RATES:
            self.menu.add_radiobutton(label=f'{speed:g}x'+(' — Normal' if speed==1 else ''),
                                     variable=self.rate,value=speed,command=lambda s=speed:self.set_rate(s))
        self.menu.add_separator()
        self.menu.add_command(label='Stop video',command=self.stop)
        self.hint = tk.Label(self.controls,text='',bg='#303949',fg=FG,font=('Segoe UI',9),padx=5)
        self._fullscreen_close = self.shell.register(self.toggle_fullscreen)
        self.tag = f'GuideKeys{id(self)}'
        self.shell.bind_class(self.tag,'<KeyPress>',self._key)
        for widget in self._widgets(self.shell):
            widget.bindtags((self.tag,)+widget.bindtags())
        for widget in (self.volume_group,self.mute_btn,self.volume):
            widget.bind('<Enter>',self.show_volume,add='+')
            widget.bind('<Leave>',self._defer_volume_hide,add='+')
            widget.bind('<FocusIn>',self.show_volume,add='+')
            widget.bind('<FocusOut>',self._defer_volume_hide,add='+')
        for widget in (self.play_btn,self.stop_btn,self.mute_btn,self.full_btn,self.settings_btn,self.close_btn):
            widget.bind('<Enter>',lambda _,b=widget:self._hint(b.hint),add='+')
            widget.bind('<Leave>',lambda _:self.hint.place_forget(),add='+')
        self.row.bind('<Configure>',self._responsive)

    @staticmethod
    def _widgets(widget):
        yield widget
        for child in widget.winfo_children():
            yield from GuidePlayer._widgets(child)

    def _hint(self, text):
        self.hint.configure(text=text)
        self.hint.place(relx=.5,y=0,anchor='n')

    def _responsive(self, event):
        # Reserve the volume slot even while hidden; adapt only at width changes.
        small = event.width < 530
        self.volume_group.configure(width=76 if small else 120)
        self.volume.configure(width=40 if small else 78)
        if event.width < 430:
            self.speed_label.pack_forget()
            self.stop_btn.pack_forget()
        else:
            self.speed_label.pack(side='right',padx=3)
            self.stop_btn.pack(side='left',after=self.play_btn,padx=(2,4))
        self.time_label.configure(font=('Segoe UI',9 if small else 10))

    def play(self, path):
        try:
            import vlc
            self.instance = vlc.Instance('--no-video-title-show','--no-osd','--audio-time-stretch')
            if self.instance is None:
                raise RuntimeError('VLC runtime could not initialize')
            self.player = self.instance.media_player_new()
            self.media = self.instance.media_new_path(str(path))
            self.player.set_media(self.media)
            self.shell.place(x=0,y=0,relwidth=1,relheight=1)
            self.host.update_idletasks()
            self.player.set_hwnd(self.host.winfo_id())
            self.player.video_set_mouse_input(False)
            self.player.video_set_key_input(False)
            self.last_volume, self.muted = 70, False
            self.volume.set(70)
            self.rate.set(1)
            self.speed_text.set('1x')
            self.player.audio_set_volume(70)
            self.player.audio_set_mute(False)
            if self.player.play() == -1:
                raise RuntimeError('The guide video could not be played')
            self._poll()
        except Exception as error:
            self.close()
            raise RuntimeError(f'Guide playback unavailable: {error}. Install matching 64-bit VLC and python-vlc.') from error

    def _poll(self):
        if not self.player:
            return
        current, total = self.player.get_time(), self.player.get_length()
        self.seek.duration = total
        if not self.seek.dragging:
            self.time.set(f'{clock(current)} / {clock(total) if total>0 else "--:--"}')
            if total > 0: self.seek.set(max(0,current)/total*1000)
        self.play_btn.draw('pause' if self.player.is_playing() else 'play')
        if str(self.player.get_state()).endswith('Error'):
            self.time.set('Playback error')
        self.timer = self.canvas.after(150,self._poll)

    def toggle(self):
        if self.player:
            if str(self.player.get_state()).endswith(('Ended','Stopped')):
                self.player.play()
            else:
                self.player.set_pause(1 if self.player.is_playing() else 0)

    def stop(self):
        if self.player: self.player.stop()

    def _seek_drag(self, value, released):
        total = self.player.get_length() if self.player else 0
        if total > 0:
            self.time.set(f'{clock(value/1000*total)} / {clock(total)}')
        if released: self.seek_to()

    def seek_to(self, _event=None):
        if self.player:
            if str(self.player.get_state()).endswith('Stopped'): self.player.play()
            self.player.set_position(self.seek.get()/1000)

    def seek_seconds(self, seconds):
        if self.player and self.player.get_length()>0:
            target = max(0,min(self.player.get_length(),self.player.get_time()+seconds*1000))
            self.player.set_time(int(target))

    def _volume_drag(self, value, _released):
        self.set_volume(value)

    def set_volume(self, value):
        value = max(0,min(100,round(float(value))))
        self.volume.set(value)
        if value>0: self.last_volume=value
        self.muted = value==0
        if self.player:
            self.player.audio_set_volume(value)
            self.player.audio_set_mute(self.muted)
        self.mute_btn.draw('muted' if self.muted else 'volume')

    def mute(self):
        if self.player:
            self.muted = not self.muted
            if not self.muted:
                self.player.audio_set_volume(self.last_volume)
                self.volume.set(self.last_volume)
            self.player.audio_set_mute(self.muted)
            self.mute_btn.draw('muted' if self.muted else 'volume')

    def show_volume(self, _event=None):
        if self.volume_timer is not None:
            self.canvas.after_cancel(self.volume_timer)
            self.volume_timer=None
        self.volume.pack(side='left',fill='x',expand=True,padx=(2,4))

    def _defer_volume_hide(self, _event=None):
        if self.volume_timer is not None: self.canvas.after_cancel(self.volume_timer)
        self.volume_timer=self.canvas.after(450,self._hide_volume)

    def _hide_volume(self):
        self.volume_timer=None
        x,y=self.volume_group.winfo_pointerxy()
        inside=(self.volume_group.winfo_rootx()<=x<self.volume_group.winfo_rootx()+self.volume_group.winfo_width()
                and self.volume_group.winfo_rooty()<=y<self.volume_group.winfo_rooty()+self.volume_group.winfo_height())
        focus=self.canvas.focus_get()
        if self.volume.dragging or inside or focus is self.volume:
            return
        self.volume.pack_forget()

    def show_settings(self):
        self.hint.place_forget()
        self.menu.update_idletasks()
        self.menu.tk_popup(self.settings_btn.winfo_rootx()-130,
                           max(0,self.settings_btn.winfo_rooty()-self.menu.winfo_reqheight()))

    def set_rate(self, rate):
        previous=self.player.get_rate() if self.player else 1
        if self.player and self.player.set_rate(float(rate))==0 and abs(self.player.get_rate()-rate)<.01:
            self.rate.set(rate)
            self.speed_text.set(f'{rate:g}x')
            return True
        self.rate.set(previous)
        self.speed_text.set(f'{previous:g}x')
        self._hint(f'{rate:g}x is unavailable for this media')
        return False

    def toggle_fullscreen(self):
        if not self.player: return
        if self.fullscreen:
            self.shell.tk.call('wm','attributes',self.shell._w,'-fullscreen',0)
            self.shell.tk.call('wm','forget',self.shell._w)
            self.shell.place(x=0,y=0,relwidth=1,relheight=1)
            self.fullscreen=False
        else:
            self.shell.place_forget()
            self.shell.tk.call('wm','manage',self.shell._w)
            self.shell.tk.call('wm','title',self.shell._w,'Research Companion — Guide Video')
            self.shell.tk.call('wm','protocol',self.shell._w,'WM_DELETE_WINDOW',self._fullscreen_close)
            self.shell.tk.call('wm','attributes',self.shell._w,'-fullscreen',1)
            self.fullscreen=True
        self.shell.focus_set()

    def _key(self, event):
        if not self.player: return
        # Preserve OS/window and application shortcuts (Alt+Space, Ctrl+...).
        if getattr(event, 'state', 0) & 0xC: return
        key=event.keysym.lower()
        if key in ('space','k'): self.toggle()
        elif key=='left': self.seek_seconds(-5)
        elif key=='right': self.seek_seconds(5)
        elif key in ('up','down'):
            self.show_volume()
            self.set_volume(self.volume.get()+(5 if key=='up' else -5))
        elif key=='m': self.mute()
        elif key=='f': self.toggle_fullscreen()
        elif key=='escape':
            self.menu.unpost()
            if self.fullscreen: self.toggle_fullscreen()
        else: return
        return 'break'

    def close(self):
        self.menu.unpost()
        if self.fullscreen: self.toggle_fullscreen()
        for name in ('timer','volume_timer'):
            callback=getattr(self,name)
            if callback is not None:
                self.canvas.after_cancel(callback)
                setattr(self,name,None)
        if self.player:
            self.player.stop()
            self.player.release()
            self.player=None
        if self.media:
            self.media.release()
            self.media=None
        if self.instance:
            self.instance.release()
            self.instance=None
        self.shell.place_forget()
        self.hint.place_forget()
