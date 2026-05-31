import { Outlet } from 'react-router-dom'
import Header from './Header'

export default function Layout() {
  return (
    <div className="app">
      <Header />

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p className="footer-copy">
          © {new Date().getFullYear()} 48 Volts
        </p>
      </footer>
    </div>
  )
}
