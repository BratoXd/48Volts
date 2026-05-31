import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/48_volts_studio_logo.png'

const SOCIAL = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/48voltsoficial?igsh=bG40cW5kZWJ4ZnA4',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@48volts_studio?_r=1&_t=ZS-96oLiY0mV7J',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 3c.3 2 1.6 3.4 3.5 3.6v2.5c-1.3 0-2.5-.4-3.5-1v5.6a4.9 4.9 0 1 1-4.9-4.9c.3 0 .6 0 .9.1v2.6a2.4 2.4 0 1 0 1.6 2.2V3h2.4z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1GxndmuKtf/',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@48volts_studio?si=zSGJvuMvVSYvfXrS',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="12" rx="3" />
        <path d="M10.5 9.3l4.5 2.7-4.5 2.7z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

const NAV = [
  { label: 'Inicio', to: '/' },
  { label: 'Sesiones', to: '/sesiones' },
  { label: 'Agenda', to: '/agendar' },
]

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '8px 0 24px',
      flexWrap: 'wrap',
      gap: 12,
    }}>
      <Link to="/">
        <img src={logo} alt="48 Volts Studio" style={{ height: 40, width: 'auto' }} />
      </Link>

      <nav style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        {NAV.map(({ label, to }) => (
          <Link
            key={to}
            to={to}
            style={{
              fontSize: 14,
              color: pathname === to ? 'var(--text)' : 'var(--muted)',
              fontWeight: pathname === to ? 500 : 400,
              textDecoration: 'none',
            }}
          >
            {label}
          </Link>
        ))}

        <span style={{ display: 'flex', gap: 12, marginLeft: 4, color: 'var(--muted)' }}>
          {SOCIAL.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', display: 'flex' }}
            >
              {icon}
            </a>
          ))}
        </span>
      </nav>
    </header>
  )
}
