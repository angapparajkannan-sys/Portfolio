import { useState } from 'react'
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/Contact.css'

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your full name.'
    if (!form.email.trim()) e.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) e.subject = 'Please enter a subject.'
    if (!form.message.trim()) e.message = 'Please enter a message.'
    else if (form.message.trim().length < 10)
      e.message = 'Message must be at least 10 characters.'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    // Frontend-only: opens the user's mail client with prefilled content
    const subject = encodeURIComponent(form.subject)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.location.href = `mailto:angapparajkannan@gmail.com?subject=${subject}&body=${body}`
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <a href="mailto:angapparajkannan@gmail.com" className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={20} />
              </div>
              <div>
                <h4>Email</h4>
                <p>angapparajkannan@gmail.com</p>
              </div>
            </a>

            <a href="tel:+917598552930" className="contact-info-item">
              <div className="contact-info-icon">
                <Phone size={20} />
              </div>
              <div>
                <h4>Phone</h4>
                <p>+91 75985 52930</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/angapparaj-v-k-56864332b/"
              target="_blank"
              rel="noreferrer"
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <Linkedin size={20} />
              </div>
              <div>
                <h4>LinkedIn</h4>
                <p>angapparaj-v-k</p>
              </div>
            </a>

            <a
              href="https://github.com/angapparajkannan-sys"
              target="_blank"
              rel="noreferrer"
              className="contact-info-item"
            >
              <div className="contact-info-icon">
                <Github size={20} />
              </div>
              <div>
                <h4>GitHub</h4>
                <p>angapparajkannan-sys</p>
              </div>
            </a>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            {submitted && (
              <div className="form-success" role="status">
                ✅ Your email client is opening — please complete sending the message.
              </div>
            )}

            <div className={`form-row ${errors.name ? 'error' : ''}`}>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder="Your full name"
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className={`form-row ${errors.email ? 'error' : ''}`}>
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className={`form-row ${errors.subject ? 'error' : ''}`}>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={update('subject')}
                placeholder="What is this about?"
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className={`form-row ${errors.message ? 'error' : ''}`}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                value={form.message}
                onChange={update('message')}
                placeholder="Write your message here..."
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary">
              <Send size={17} /> Send Message
            </button>

            <p className="form-note">
              This form opens your default email client — no data is stored or
              sent to any server. For direct contact, email{' '}
              <a href="mailto:angapparajkannan@gmail.com">
                angapparajkannan@gmail.com
              </a>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}