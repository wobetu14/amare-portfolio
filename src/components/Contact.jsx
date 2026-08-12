import { useState } from 'react'
import { contact } from '../data/portfolio'
import { mailHref, whatsappHref, whatsappCallHref } from '../utils/links'
import Reveal from './Reveal'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  // No backend — compose an email to the expert with the form contents.
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Consultancy inquiry from ${form.name || 'website visitor'}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const channels = [
    { icon: '📞', label: 'Call', value: contact.phoneDisplay, href: whatsappCallHref, external: true },
    { icon: '✉️', label: 'Email', value: contact.email, href: mailHref() },
    { icon: '💬', label: 'WhatsApp', value: 'Chat instantly', href: whatsappHref(), external: true },
    { icon: '📍', label: 'Location', value: contact.location },
  ]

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
            {sent ? (
              <div className="contact__success">
                <span className="contact__success-icon">✅</span>
                <h3>Thank you!</h3>
                <p>
                  Your email client should now be open with your message. Prefer a quicker route?
                </p>
                <div className="contact__success-actions">
                  <a href={whatsappCallHref} target="_blank" rel="noreferrer" className="btn btn--primary">📞 WhatsApp Now</a>
                  <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn btn--outline">
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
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
                <button type="submit" className="btn btn--primary contact__submit">
                  ➤ Send message
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
