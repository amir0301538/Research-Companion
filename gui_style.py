"""Local Tk styling and vector icons; no network assets or extra dependencies."""
import tkinter as tk
from PIL import Image, ImageDraw, ImageTk

NAVY = '#061D3B'
BLUE = '#0754F8'
RED = '#DE1019'
AMBER = '#E58000'
HEADING = '#DFE9FD'
BORDER = '#B9CBE9'


def academic_logo(parent):
    canvas = tk.Canvas(parent, width=58, height=58, bg=NAVY, highlightthickness=0)
    for y, color in ((44, '#F1F7FF'), (35, '#1689EA'), (26, '#E5F1FF')):
        canvas.create_polygon(7,y,29,y-8,51,y,29,y+8, fill=color, outline='#81ACDC')
        canvas.create_line(29,y+8,29,y+13,51,y+5,51,y, fill=color, width=3)
    canvas.create_polygon(5,14,29,4,54,14,29,24,fill='white',outline='#D6E9FF')
    canvas.create_polygon(17,20,29,25,42,20,42,28,29,33,17,28,fill='#D9EDFF')
    canvas.create_line(51,15,51,30,fill='#63B5FF',width=2)
    return canvas


def icon(parent, kind, color='white'):
    scale = max(1, parent.winfo_fpixels('1i') / 96)
    side = round(16 * scale)
    im = Image.new('RGBA', (64,64)); d = ImageDraw.Draw(im)
    if kind == 'play':
        d.polygon([(18,8),(54,32),(18,56)],fill=color)
    elif kind == 'trash':
        d.line([(14,18),(50,18)],fill=color,width=5)
        d.line([(24,10),(40,10)],fill=color,width=5)
        d.line([(18,23),(21,54),(43,54),(46,23)],fill=color,width=4)
        d.line([(29,26),(29,47)],fill=color,width=3);d.line([(36,26),(36,47)],fill=color,width=3)
    elif kind == 'refresh':
        d.arc((10,10,54,54),35,200,fill=color,width=5)
        d.arc((10,10,54,54),215,380,fill=color,width=5)
        d.polygon([(7,16),(7,34),(24,31)],fill=color)
        d.polygon([(57,48),(57,30),(40,33)],fill=color)
    elif kind == 'monitor':
        d.rounded_rectangle((6,7,58,44),radius=3,outline=color,width=4)
        d.line([(32,45),(32,55),(18,55),(46,55)],fill=color,width=4)
    elif kind == 'chart':
        for x,y in [(8,34),(26,22),(44,9)]:d.rectangle((x,y,x+11,55),outline=color,width=4)
    elif kind == 'document':
        d.line([(15,6),(39,6),(52,19),(52,57),(15,57),(15,6)],fill=color,width=4)
        d.line([(38,7),(38,20),(51,20)],fill=color,width=4)
        for y in (29,38,47):d.line([(23,y),(44,y)],fill=color,width=3)
    return ImageTk.PhotoImage(im.resize((side,side),Image.Resampling.LANCZOS),master=parent)


class AccentButton(tk.Button):
    """Native keyboard-accessible button with clear hover/focus/disabled states."""
    def __init__(self,parent,*,color=BLUE,outline=False,icon_name=None,**kwargs):
        self.accent = color; self.outline = outline
        font=kwargs.pop('font',('Segoe UI',10,'bold'))
        super().__init__(parent,font=font,relief=tk.FLAT,bd=1,
            highlightthickness=1,highlightbackground=color,highlightcolor='#4EA0FF',
            padx=12,pady=7,cursor='hand2',takefocus=True,**kwargs)
        if icon_name:
            self.icon = icon(self,icon_name,color if outline else 'white')
            self.configure(image=self.icon,compound=tk.LEFT)
        self.bind('<Enter>',self._hover)
        self.bind('<Leave>',lambda _:self._paint())
        self._paint()

    def configure(self,cnf=None,**kwargs):
        result=super().configure(cnf,**kwargs)
        if 'state' in kwargs and hasattr(self,'accent'):self._paint()
        return result
    config=configure

    def _paint(self):
        disabled=str(self.cget('state'))==tk.DISABLED
        bg='#F1F5FA' if disabled else '#F1F6FF' if self.outline else self.accent
        fg='#617187' if disabled else self.accent if self.outline else 'white'
        super().configure(bg=bg,fg=fg,disabledforeground=fg,
            activebackground='#DCEAFF' if self.outline else self.accent,
            activeforeground=self.accent if self.outline else 'white',
            highlightbackground='#C6D2E3' if disabled else self.accent)

    def _hover(self,_event):
        if str(self.cget('state'))!=tk.DISABLED:
            super().configure(bg='#E1EDFF' if self.outline else '#123C91' if self.accent==BLUE else '#AC151D' if self.accent==RED else '#B76400')


def section_heading(parent,text,kind):
    bar=tk.Frame(parent,bg=HEADING,padx=10,pady=7)
    label=tk.Label(bar,text='  '+text,bg=HEADING,fg='#08172C',font=('Segoe UI',12,'bold'),anchor='w')
    label.icon=icon(label,kind,'#09192B');label.configure(image=label.icon,compound=tk.LEFT)
    label.pack(side=tk.LEFT)
    bar.pack(fill=tk.X,padx=5,pady=(5,12))
    return bar
