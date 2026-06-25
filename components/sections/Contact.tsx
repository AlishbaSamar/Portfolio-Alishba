'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import type { ContactData } from '@/data/portfolio';

interface ContactProps {
  contact: ContactData;
}

export default function Contact({ contact }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete all fields before sending.');
      setStatus('');
      return;
    }

    setError('');
    setStatus('Opening your email client...');

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="section-title">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Let&apos;s Build Together</h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-soft"
          >
            <div className="grid gap-6">
              <label className="space-y-2 text-sm text-slate-300">
                <span>Name</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-brand-500"
                  type="text"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                <span>Email</span>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-brand-500"
                  type="email"
                  placeholder="you@example.com"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                <span>Message</span>
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-brand-500"
                  rows={5}
                  placeholder="Tell me about your project."
                />
              </label>
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
                Send Message
              </button>
            </div>
          </motion.form>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Reach Out</p>
            <div className="mt-6 space-y-4 text-slate-300">
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <a href={`mailto:${contact.email}`} className="text-lg font-medium text-white hover:text-brand-300">
                  {contact.email}
                </a>
              </div>
              <div>
                <p className="text-sm text-slate-400">Phone</p>
                <a href={`tel:${contact.phone}`} className="text-lg font-medium text-white hover:text-brand-300">
                  {contact.phone}
                </a>
              </div>
              <div>
                <p className="text-sm text-slate-400">LinkedIn</p>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-lg font-medium text-white hover:text-brand-300">
                  linkedin.com/in/alishba-samar-samar-227b0b288
                </a>
              </div>
              <div>
                <p className="text-sm text-slate-400">GitHub</p>
                <a href={contact.github} target="_blank" rel="noreferrer" className="text-lg font-medium text-white hover:text-brand-300">
                  github.com/AlishbaSamar
                </a>
              </div>
            </div>
            <p className="mt-8 rounded-3xl bg-white/5 px-4 py-4 text-sm text-slate-300">{contact.note}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
