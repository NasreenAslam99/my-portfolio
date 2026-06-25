import { useState, useRef, useEffect } from 'react'

function useVisible() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true)
    }, { threshold: 0.1 })

    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return [ref, visible]
}

export default function Contact() {
  const [ref, visible] = useVisible()
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState('idle')

  const handle = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('https://formspree.io/f/mzdledlz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(form)
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }

    setTimeout(() => setStatus('idle'), 4000)
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(168,85,247,0.2)',
    borderRadius: '12px',
    padding: '14px 16px',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    transition: '0.3s'
  }

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: '100px 20px',
        background: 'radial-gradient(circle at top, rgba(168,85,247,0.08), transparent)',
        color: '#fff'
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* HEADER */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: '0.8s'
          }}
        >
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800 }}>
            Get In <span style={{ color: '#a855f7' }}>Touch</span>
          </h2>
          <p style={{ color: '#aaa', marginTop: 8 }}>
            Let’s build something amazing together ✨
          </p>
        </div>

        {/* GRID (RESPONSIVE FIX) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth < 768 ? '1fr' : '1fr 1.3fr',
            gap: '40px',
            marginTop: '50px'
          }}
        >

          {/* LEFT */}
          <div>

            <p style={{ color: '#aaa', lineHeight: 1.8 }}>
              I’m open to opportunities and collaborations.
            </p>

            {/* CONTACT BOX */}
            {[
              ['📧', 'Email', 'nasreenaslamji@gmail.com', 'mailto:'],
              ['📱', 'Phone', '+91 8668065615', 'tel:'],
              ['📍', 'Location', 'Chennai, India', '#']
            ].map(([icon, label, value, prefix]) => (
              <a
                key={label}
                href={prefix === '#' ? '#' : prefix + value}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: '14px',
                  marginTop: 12,
                  borderRadius: 12,
                  textDecoration: 'none',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(168,85,247,0.15)',
                  transition: '0.3s'
                }}
              >
                <span>{icon}</span>
                <div>
                  <p style={{ color: '#777', fontSize: 12 }}>{label}</p>
                  <p style={{ color: '#fff' }}>{value}</p>
                </div>
              </a>
            ))}

          </div>

          {/* RIGHT */}
          <div>

            {/* FORM STATUS */}
            {status === 'success' && (
              <p style={{ color: '#22c55e', marginBottom: 10 }}>
                ✅ Message sent successfully!
              </p>
            )}

            {status === 'error' && (
              <p style={{ color: '#ef4444', marginBottom: 10 }}>
                ❌ Failed. Try email instead.
              </p>
            )}

            {/* FORM */}
            <form onSubmit={submit} style={{ display: 'grid', gap: 14 }}>

              <input
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handle}
                style={inputStyle}
              />

              <input
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handle}
                style={inputStyle}
              />

              <input
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handle}
                style={inputStyle}
              />

              <textarea
                name="message"
                placeholder="Message"
                value={form.message}
                onChange={handle}
                rows={5}
                style={{ ...inputStyle, resize: 'none' }}
              />

              <button
                type="submit"
                disabled={status === 'sending'}
                style={{
                  padding: '14px',
                  borderRadius: 12,
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 700,
                  color: '#fff',
                  background: status === 'sending'
                    ? '#555'
                    : 'linear-gradient(135deg,#a855f7,#ec4899)'
                }}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {/* fallback */}
              <a
                href="mailto:nasreenaslamji@gmail.com"
                style={{ color: '#a855f7', textAlign: 'center', fontSize: 13 }}
              >
                Or email me directly →
              </a>

            </form>

          </div>
        </div>
      </div>
    </section>
  )
}