import { CheckCircle2, CircleAlert, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types';

export function ToastStack({ toasts, dismiss }:{toasts:ToastMessage[];dismiss:(id:number)=>void}) { return <div className="toast-stack" aria-live="polite">{toasts.map(t=><div className={`toast ${t.type}`} key={t.id}>{t.type==='success'?<CheckCircle2/>:t.type==='error'?<CircleAlert/>:<Info/>}<span>{t.text}</span><button onClick={()=>dismiss(t.id)} aria-label="Dismiss"><X/></button></div>)}</div>; }
