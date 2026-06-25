export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        padding: '40px 20px',
        textAlign: 'center',
        background:
          'radial-gradient(circle at top, rgba(168,85,247,0.08), transparent)',
        borderTop: '1px solid rgba(168,85,247,0.15)',
        color: '#aaa'
      }}
    >
      {/* glow effect */}
      <div
        style={{
          position: 'absolute',
          top: '-40px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '200px',
          height: '200px',
          background:
            'radial-gradient(circle, rgba(168,85,247,0.2), transparent)',
          filter: 'blur(30px)',
          zIndex: 0
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        
        {/* NAME */}
        <p style={{ fontSize: '0.9rem', marginBottom: '10px' }}>
          Designed & Built by{' '}
          <span
            style={{
              background:
                'linear-gradient(135deg, #a855f7, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 700
            }}
          >
            Nasreen Aslam
          </span>
        </p>

        {/* TAGLINE */}
        <p
          style={{
            fontSize: '0.8rem',
            color: '#666',
            marginBottom: '14px'
          }}
        >
          Frontend Developer • Angular • React • UI/UX Lover ✨
        </p>

        {/* LINKS (optional but premium touch) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '14px',
            flexWrap: 'wrap',
            marginBottom: '14px'
          }}
        >
          {[
            { label: 'GitHub', href: 'https://github.com' },
            { label: 'LinkedIn', href: 'https://linkedin.com' },
            { label: 'Email', href: 'mailto:nasreenaslamji@gmail.com' }
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: '0.78rem',
                color: '#a855f7',
                textDecoration: 'none',
                padding: '6px 12px',
                border: '1px solid rgba(168,85,247,0.25)',
                borderRadius: '20px',
                transition: '0.3s',
                background: 'rgba(168,85,247,0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  'rgba(168,85,247,0.15)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  'rgba(168,85,247,0.05)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* COPYRIGHT */}
        <p style={{ fontSize: '0.75rem', color: '#555' }}>
          © {new Date().getFullYear()} All Rights Reserved
        </p>
      </div>
    </footer>
  )
}