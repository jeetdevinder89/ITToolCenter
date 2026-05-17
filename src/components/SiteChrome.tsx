import { Link, NavLink } from 'react-router-dom'

type SiteHeaderProps = {
  homeToneLabel?: string
}

export function SiteHeader({ homeToneLabel = 'Premium operations toolkit' }: SiteHeaderProps) {
  return (
    <header className="global-header fade-rise" style={{ animationDelay: '20ms' }}>
      <div className="brand-block">
        <span className="brand-badge">IT</span>
        <div>
          <p className="brand-kicker">{homeToneLabel}</p>
          <h1>ITToolCenter</h1>
        </div>
      </div>

      <nav className="top-nav" aria-label="Global">
        <a href="/#workspace">Workspace</a>
        <a href="/#roadmap">Roadmap</a>
        <NavLink to="/docs-preview" className={({ isActive }) => (isActive ? 'nav-link-active' : '')}>Docs</NavLink>
        <NavLink to="/api-plans" className={({ isActive }) => (isActive ? 'nav-link-active' : '')}>API Plans</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link-active' : '')}>Contact</NavLink>
      </nav>

      <Link className="nav-cta" to="/">Home</Link>
    </header>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="global-footer fade-rise" style={{ animationDelay: '120ms' }}>
      <div className="global-footer__cols">
        <div className="global-footer__brand">
          <strong>ITToolCenter</strong>
          <p>Professional IT tooling platform for beginners and specialists.</p>
        </div>

        <div className="global-footer__links">
          <p>Resources</p>
          <Link to="/docs-preview">Docs Preview</Link>
          <Link to="/api-plans">API Plans</Link>
          <Link to="/changelog">Changelog</Link>
        </div>

        <div className="global-footer__links">
          <p>Legal</p>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

      <div className="global-footer__bar">
        <span>© {year} ITToolCenter</span>
        <a href="/#workspace">Open workspace</a>
      </div>
    </footer>
  )
}
