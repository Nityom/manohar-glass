'use client';

import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { collections, whatsApp } from '../content';

const services = collections.map((collection) => collection.title);

export default function EnquiryForm() {
  const [service, setService] = useState('');
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const selection = new URLSearchParams(window.location.search).get('service');
    if (services.includes(selection as typeof services[number])) setService(selection!);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const mobile = String(data.get('mobile') || '').trim();
    const selectedService = String(data.get('service') || '');
    const message = String(data.get('message') || '').trim();
    const nameInput = form.elements.namedItem('name') as HTMLInputElement;
    const mobileInput = form.elements.namedItem('mobile') as HTMLInputElement;
    const messageInput = form.elements.namedItem('message') as HTMLTextAreaElement;
    nameInput.setCustomValidity(name.length >= 2 ? '' : 'Enter your name.');
    mobileInput.setCustomValidity(/^(?:\+?91)?[6-9]\d{9}$/.test(mobile.replace(/[\s()-]/g, '')) ? '' : 'Enter a valid 10-digit Indian mobile number.');
    messageInput.setCustomValidity(message.length >= 10 ? '' : 'Tell us a little about your project.');
    if (!form.reportValidity()) return;
    const text = `Hello Mohan Glass Decor, I’d like to enquire about ${selectedService}.\n\nName: ${name}\nMobile: ${mobile}\n\n${message}`;
    const link = `${whatsApp}?text=${encodeURIComponent(text)}`;
    setDraft(link);
    window.open(link, '_blank', 'noopener,noreferrer');
  }

  return <form className="enquiry-form" onSubmit={submit} aria-labelledby="enquiry-title" onChange={() => { if (draft) setDraft(''); }}>
    <h3 id="enquiry-title">Tell us about your project</h3>
    <div className="form-row">
      <label>Your name<input name="name" autoComplete="name" placeholder="Full name" required maxLength={100} onInput={(event) => event.currentTarget.setCustomValidity('')} /></label>
      <label>Mobile number<input type="tel" name="mobile" autoComplete="tel" placeholder="+91" required maxLength={20} onInput={(event) => event.currentTarget.setCustomValidity('')} /></label>
    </div>
    <label>Required service<span className="select-wrap"><select name="service" required value={service} onChange={(event) => setService(event.currentTarget.value)}>
      <option value="" disabled>Select a service</option>{services.map((item) => <option key={item}>{item}</option>)}<option>Other / Not sure yet</option>
    </select><ChevronDown size={15} aria-hidden="true" /></span></label>
    <label>Message<textarea name="message" placeholder="Share an idea, dimensions or a finish you like." rows={3} required maxLength={1200} onInput={(event) => event.currentTarget.setCustomValidity('')} /></label>
    <div className="form-submit"><button type="submit" className="action action-solid">Continue to WhatsApp<ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" /></button>
      <p>Review and send your message in WhatsApp.</p>
      {draft && <p role="status">Your draft is ready. <a href={draft} target="_blank" rel="noopener noreferrer">Open your message in WhatsApp</a>.</p>}
    </div>
  </form>;
}
