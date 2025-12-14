import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Education', to: '/education' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]

const SiteLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
    }`

  return (
    <div className="min-h-screen bg-white text-slate-800 font-body">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="font-display text-lg tracking-tight">
            Marketing &amp; Beyond
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="rounded-full bg-sky-300 px-4 py-2 text-sm font-semibold text-slate-900 shadow-soft transition hover:bg-sky-400"
            >
              Book a Strategy Call
            </Link>
          </nav>

          <button
            className="text-slate-100 md:hidden"
            aria-label="Open navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="text-xl">{menuOpen ? '×' : '☰'}</span>
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/5 px-4 pb-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={navLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="rounded-full bg-sky-300 px-4 py-2 text-sm font-semibold text-slate-900 shadow-soft transition hover:bg-sky-400"
                onClick={() => setMenuOpen(false)}
              >
                Book a Strategy Call
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto flex max-w-6xl flex-1 flex-col gap-16 px-4 py-12">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Marketing &amp; Beyond.</p>
          <div className="flex gap-4">
            <a className="hover:text-slate-900" href="#privacy">
              Privacy
            </a>
            <a className="hover:text-slate-900" href="#terms">
              Terms
            </a>
            <a className="hover:text-slate-900" href="mailto:hello@marketingandbeyond.com">
              hello@marketingandbeyond.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default SiteLayout

