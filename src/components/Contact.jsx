import { useState } from 'react'
import { contact } from '../data/portfolio'
import { gmailHref, whatsappHref, whatsappCallHref } from '../utils/links'
import Reveal from './Reveal'
import './Contact.css'

// Web3Forms delivers the contact form straight to contact.email — no backend.
// Free access key from https://web3forms.com; safe to expose publicly. Override
// it with VITE_WEB3FORMS_ACCESS_KEY in a .env file if you prefer.
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'bbd27664-907c-4cfe-96f5-8e10f16735fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  // 'idle' | 'sending' | 'sent' | 'error'
  const [status, setStatus] = useState('idle')

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const resetForm = () => setForm({ name: '', email: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.target)
    data.append('access_key', WEB3FORMS_ACCESS_KEY)
    data.append('subject', `Consultancy inquiry from ${form.name || 'website visitor'}`)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const json = await res.json()
      if (json.success) {
        setStatus('sent')
        resetForm()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const channels = [
    { icon: '📞', label: 'Call', value: contact.phoneDisplay, href: whatsappCallHref, external: true },
    { icon: '✉️', label: 'Email', value: contact.email, href: gmailHref(), external: true },
    { icon: '💬', label: 'WhatsApp', value: 'Chat instantly', href: whatsappHref(), external: true },
    { icon: '📍', label: 'Location', value: contact.location },
  ]

  const sending = status === 'sending'

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__eyebrow">Contact</span>
          <h2 className="section__title">Let’s discuss your next project</h2>
          <p className="section__subtitle">
            Reach out for consultancy, research, evaluation, or training — a reply is a message away.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__channels">
            {channels.map((c) =>
              c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="contact__channel card"
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noreferrer' : undefined}
                >
                  <span className="contact__channel-icon">{c.icon}</span>
                  <span className="contact__channel-text">
                    <strong>{c.label}</strong>
                    <span>{c.value}</span>
                  </span>
                </a>
              ) : (
                <div key={c.label} className="contact__channel card contact__channel--static">
                  <span className="contact__channel-icon">{c.icon}</span>
                  <span className="contact__channel-text">
                    <strong>{c.label}</strong>
                    <span>{c.value}</span>
                  </span>
                </div>
              )
            )}
          </Reveal>

          <Reveal className="contact__form-wrap card" delay={120}>
            {status === 'sent' ? (
              <div className="contact__success">
                <span className="contact__success-icon">✅</span>
                <h3>Thank you!</h3>
                <p>
                  Your message has been sent — Dr. Amare will get back to you shortly. Prefer a
                  quicker route?
                </p>
                <div className="contact__success-actions">
                  <a href={whatsappCallHref} target="_blank" rel="noreferrer" className="btn btn--primary">📞 WhatsApp Now</a>
                  <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn btn--outline">
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            ) : status === 'error' ? (
              <div className="contact__success">
                <span className="contact__success-icon">⚠️</span>
                <h3>Something went wrong</h3>
                <p>
                  Your message couldn’t be sent just now. Please try again, or reach out directly.
                </p>
                <div className="contact__success-actions">
                  <button type="button" className="btn btn--primary" onClick={() => setStatus('idle')}>
                    ↺ Try again
                  </button>
                  <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn btn--outline">
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                {/* Honeypot — hidden from users; bots that fill it are flagged as spam. */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="contact__honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                />
                <label>
                  Name
                  <input name="name" value={form.name} onChange={update} required placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    required
                    placeholder="you@organization.com"
                  />
                </label>
                <label>
                  Message
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={update}
                    required
                    rows={4}
                    placeholder="Tell me about your project or inquiry…"
                  />
                </label>
                <button type="submit" className="btn btn--primary contact__submit" disabled={sending}>
                  {sending ? '⏳ Sending…' : '➤ Send message'}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
