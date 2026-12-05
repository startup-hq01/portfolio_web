'use client';

import type { FormEvent } from 'react';
import { whatsappUrl } from '@/lib/format';
import { Chat } from './Icons';

export function ContactForm({ whatsapp, services }: { whatsapp: string; services: string[] }) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim();
    const service = String(data.get('service') || '');
    const message = String(data.get('message') || '').trim();

    const lines = ['Hello Graphic Oasis,'];
    if (name) lines.push(`My name is ${name}.`);
    if (service) lines.push(`I'm interested in: ${service}.`);
    if (message) lines.push('', message);

    window.open(whatsappUrl(whatsapp, lines.join('\n')), '_blank', 'noopener');
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h2 className="h3">Send a message</h2>
      <p className="muted">This opens WhatsApp with your message ready to send.</p>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" name="name" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="cf-service">I’m interested in</label>
        <select id="cf-service" name="service" defaultValue="">
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="cf-message">Tell us about your project</label>
        <textarea id="cf-message" name="message" required />
      </div>
      <button className="btn btn--primary" type="submit">
        <Chat /> Continue on WhatsApp
      </button>
    </form>
  );
}
