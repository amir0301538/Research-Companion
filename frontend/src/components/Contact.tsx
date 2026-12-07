import { useState, type FormEvent } from 'react';
import { LoaderCircle, Send } from 'lucide-react';
import { api } from '../services/api';
import { SectionHeading } from './SectionHeading';

export function Contact({ notify }: { notify:(text:string,type?:'success'|'error'|'info')=>void }) {
  const [loading,setLoading]=useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); const form=e.currentTarget; const data=new FormData(form);
    try { const result=await api.contact(Object.fromEntries(data)); notify(result.message, result.deliveryMode==='smtp'?'success':'info'); form.reset(); }
    catch(error) { notify(error instanceof Error?error.message:'Unable to send message.','error'); }
    finally { setLoading(false); }
  }
  return <section className="section contact-section" id="contact"><div className="contact-copy"><SectionHeading eyebrow="Start a conversation" title="Have a research or software idea worth connecting?" copy="Send a focused message to the AAA Nexus team. The form uses the backend email service and reports development preview mode honestly when live SMTP is not configured."/><div className="contact-note"><b>Connecting Ideas.</b><span>Engineering the Future.</span></div></div>
    <form className="contact-form" onSubmit={submit}><label>Name<input name="name" required minLength={2} maxLength={80} placeholder="Your name"/></label><label>Email<input type="email" name="email" required placeholder="you@example.com"/></label><label>Subject<input name="subject" required minLength={3} maxLength={150} placeholder="What would you like to discuss?"/></label><label>Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Tell us about your idea..."/></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><button className="button" disabled={loading}>{loading?<LoaderCircle className="spin"/>:<Send/>}{loading?'Sending...':'Send message'}</button></form>
  </section>;
}
