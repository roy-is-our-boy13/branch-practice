import { useState } from 'react'
import './ContactPage.css'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="contact-container" id="contact">
      <div className="contact-wrapper">
        <div className="contact-info">
          <h1>Get in Touch</h1>
          <p className="contact-subtitle">
            Have a question, project idea, or feedback? Fill out the form and our team will get back to you within 24 hours.
          </p>

          <div className="info-items">
            <div className="info-item">
              <span className="info-label">Email</span>
              <a href="mailto:hello@example.com">hello@example.com</a>
            </div>
            <div className="info-item">
              <span className="info-label">Phone</span>
              <a href="tel:+15551234567">+1 (555) 123-4567</a>
            </div>
            <div className="info-item">
              <span className="info-label">Office</span>
              <p>123 Innovation Way, Suite 400<br />San Jose, CA 95113</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          {submitted ? (
            <div className="success-message">
              <h2>Message Sent!</h2>
              <p>Thank you for reaching out. We will reply shortly.</p>
              <button
                type="button"
                className="btn-reset"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <button type="submit" className="btn-submit">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default ContactPage
