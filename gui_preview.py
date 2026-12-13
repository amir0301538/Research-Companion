"""Reusable Tk visual workspace. Only image bytes cross the worker boundary."""
import io
import tkinter as tk
from PIL import Image, ImageOps, ImageTk
from gui_video import GuidePlayer, guide_path
from gui_style import AccentButton, section_heading, BLUE


class PreviewWorkspace(tk.Frame):
    def __init__(self, parent):
        super().__init__(parent, bg='white', highlightbackground='#BBCBE3', highlightthickness=1)
        self.mode = 'idle'
        self.source = None
        self.photo = None
        self._redraw_id = None
        self._display_key = None
        self.reference_aspect = 1280 / 900  # existing browser viewport, not a full-page image
        self._height_request = None
        header = section_heading(self, 'Preview Workspace', 'monitor')
        self.guide_button = AccentButton(header, text=' Guide Video', command=self.show_guide,
                                        color=BLUE, icon_name='play')
        self.guide_button.pack(side=tk.RIGHT)
        line = tk.Frame(self, bg='white')
        line.pack(fill=tk.X, padx=8, pady=(0, 6))
        self.status = tk.StringVar(value='Preview Idle')
        self.badge = tk.Label(line, textvariable=self.status, bg='#DCFCE7', fg='#175721',
                              font=('Segoe UI', 10, 'bold'), padx=8, pady=6)
        self.badge.pack(side=tk.LEFT)
        self.url = tk.StringVar(value='No active browser page')
        tk.Entry(line, textvariable=self.url, state='readonly', relief=tk.SOLID, bd=1,
                 font=('Segoe UI', 10), readonlybackground='#F8FAFC').pack(side=tk.LEFT, fill=tk.X, expand=True, padx=(12, 0))
        self.canvas = tk.Canvas(self, bg='#EFF5FE', highlightthickness=0, width=1, height=480)
        self.canvas.pack(fill=tk.BOTH, expand=True, padx=8, pady=(0, 8))
        self.image_item = self.canvas.create_image(0, 0, anchor='center')
        self.text_item = self.canvas.create_text(0, 0, anchor='center', justify='center',
            fill='#475569', font=('Segoe UI', 11), text='')
        self.heading_item = self.canvas.create_text(0, 0, anchor='center', justify='center',
            fill='#09182D', font=('Segoe UI', 17, 'bold'), text='')
        self.monitor_items = [self.canvas.create_rectangle(0,0,0,0,outline='#607FA6',width=3),
            self.canvas.create_oval(0,0,0,0,outline='#607FA6',width=2),
            self.canvas.create_line(0,0,0,0,fill='#607FA6',width=3),
            self.canvas.create_line(0,0,0,0,fill='#607FA6',width=3),
            self.canvas.create_line(0,0,0,0,fill='#607FA6',width=2),
            self.canvas.create_oval(0,0,0,0,outline='#607FA6',width=2)]
        self.canvas.bind('<Configure>', self._schedule_draw)
        self.video = GuidePlayer(self.canvas, self.idle)
        self.idle()

    def _message(self, text):
        self.source = None
        self.photo = None
        self._display_key = None
        self.canvas.itemconfigure(self.image_item, image='')
        self.canvas.itemconfigure(self.text_item, text=text, state='normal')
        self.canvas.itemconfigure(self.heading_item, text='', state='hidden')
        for item in self.monitor_items: self.canvas.itemconfigure(item,state='hidden')
        self._schedule_draw()

    def idle(self, message=None):
        self.video.close()
        self.mode = 'idle'
        self.guide_button.configure(state=tk.NORMAL)
        self.status.set('● Preview Idle')
        self.badge.configure(bg='#DCFCE7', fg='#175721')
        self.url.set('No active browser page')
        self._message(message or 'Enable Show Browser Window and start scraping\nto view live browser activity here.\n\nSelect Guide Video for the application walkthrough.')
        if not message:
            self.canvas.itemconfigure(self.heading_item,text='Preview Workspace',state='normal')
            for item in self.monitor_items:self.canvas.itemconfigure(item,state='normal')

    def begin(self, url=''):
        self.video.close()
        self.mode = 'live'
        self.guide_button.configure(state=tk.DISABLED)
        self.set_monitor_status('Live Browser • Starting', 'loading')
        self.url.set(url or 'Waiting for the current profile')
        self._message('Waiting for the actual scraping browser…\n\nSame session as the Chrome window. Preview is visual only.')

    def show_guide(self):
        if self.mode == 'live':
            return
        try:
            path=guide_path()
            self.video.close()
            self.mode='guide'
            self.status.set('Guide Video')
            self.url.set(path.name)
            self.video.play(path)
        except Exception as error:
            self.mode='idle'
            self.status.set('Guide unavailable')
            self._message(str(error))

    def set_monitor_status(self, label, kind='live'):
        """Update Preview Workspace badge text/colors only — layout unchanged."""
        styles = {
            'live': ('#DCFCE7', '#166534'),
            'loading': ('#DBEAFE', '#1E40AF'),
            'rate_limit': ('#FEE2E2', '#991B1B'),
            'verify': ('#FFEDD5', '#9A3412'),
            'paused': ('#FFEDD5', '#9A3412'),
            'done': ('#DCFCE7', '#166534'),
        }
        bg, fg = styles.get(kind, styles['live'])
        self.status.set(label)
        self.badge.configure(bg=bg, fg=fg)

    def frame(self, data):
        if self.mode != 'live':
            return
        with Image.open(io.BytesIO(data['image'])) as image:
            if image.width * image.height > 4_000_000:
                raise ValueError('Preview dimensions exceed their limit')
            self.source = image.convert('RGB')
        self._display_key = None
        self.url.set(data['url'])
        if 'HTTP 429' not in self.status.get():
            self.set_monitor_status('Live Browser • Scraping', 'live')
        self.canvas.itemconfigure(self.text_item, state='hidden')
        self.canvas.itemconfigure(self.heading_item,state='hidden')
        for item in self.monitor_items:self.canvas.itemconfigure(item,state='hidden')
        self._draw()

    def finish(self, state):
        self.mode = 'finished'
        self.guide_button.configure(state=tk.NORMAL)
        if state == 'COMPLETED':
            self.set_monitor_status('Scraping Completed', 'done')
        elif state == 'BLOCKED':
            self.set_monitor_status('HTTP 429 • Rate Limited', 'rate_limit')
        elif state in ('CANCELLED', 'WARNING'):
            self.set_monitor_status('Scraping Paused', 'paused')
        else:
            self.set_monitor_status('Preview • ' + state.title(), 'paused')
        if self.source is None:
            self._message('Browser preview ' + state.lower() + '.\nSee Activity Logs for details.')

    def manual(self):
        self.set_monitor_status('Verification Required', 'verify')
        self._message('Manual verification is required in the actual Chrome window.\n\nThis visual preview is not interactive.')

    def _schedule_draw(self, _event=None):
        if self._redraw_id is not None:
            self.after_cancel(self._redraw_id)
        self._redraw_id = self.after(60, self._draw)

    def _draw(self):
        self._redraw_id = None
        width, height = self.canvas.winfo_width(), self.canvas.winfo_height()
        # Reserve width-derived height instead of fitting the page into a thumbnail.
        # Use a stable viewport aspect; incoming frames never resize the panel.
        desired = max(480, round(width / self.reference_aspect))
        if desired != self._height_request:
            self._height_request = desired
            self.canvas.configure(height=desired)
        self.canvas.coords(self.text_item, width / 2, height * .61)
        self.canvas.itemconfigure(self.text_item, width=max(80, width - 30))
        self.canvas.coords(self.heading_item,width/2,height*.46)
        self.canvas.itemconfigure(self.heading_item,width=max(80,width-30))
        x,y=width/2,height*.28
        for item,coords in zip(self.monitor_items,[(x-48,y-32,x+48,y+26),(x-20,y-25,x+20,y+15),
                (x-14,y+28,x-18,y+44,x+18,y+44,x+14,y+28),(x-30,y+45,x+30,y+45),
                (x-19,y-5,x+19,y-5),(x-9,y-25,x+9,y+15)]):
            self.canvas.coords(item,*coords)
        if self.source is not None and width > 2 and height > 2:
            key = (id(self.source), width, height)
            if key != self._display_key:
                fitted = ImageOps.contain(self.source, (width, height), Image.Resampling.LANCZOS)
                self.photo = ImageTk.PhotoImage(fitted, master=self)
                self.canvas.itemconfigure(self.image_item, image=self.photo)
                self._display_key = key
            self.canvas.coords(self.image_item, width / 2, height / 2)

    def close(self):
        self.video.close()
        if self._redraw_id is not None:
            self.after_cancel(self._redraw_id)
            self._redraw_id = None
        self.source = self.photo = None
