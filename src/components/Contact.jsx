import { useState } from 'react'
import Reveal from './Reveal'
import { contact } from '../data/profile'

const linkedin = {
  label: 'in',
  href: 'https://www.linkedin.com/in/diana-larrisa-dascalescu-01b8b1101/',
  name: 'LinkedIn',
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <footer id="contact">
      <Reveal>
        <h2>Let's build something great</h2>
        <p>
          I'm open to interesting frontend roles and collaborations. Feel free
          to reach out — I'd love to hear about your project.
        </p>
        <div className="contact-details">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a
            className="linkedin-link"
            href={linkedin.href}
            aria-label={linkedin.name}
            target="_blank"
            rel="noreferrer"
          >
            {linkedin.label}
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              aria-label="Your name"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              required
              aria-label="Your email"
            />
          </div>
          <textarea
            name="message"
            placeholder="Tell me about your project or opportunity…"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
            aria-label="Your message"
          />
          <button type="submit" className="btn btn-primary form-submit">
            Send message
          </button>
          {sent && (
            <p className="form-note">
              Your email app should open with the message ready to send.
            </p>
          )}
        </form>

        <p className="copyright">© 2026 {contact.name} · {contact.role}</p>
      </Reveal>
    </footer>
  )
}
