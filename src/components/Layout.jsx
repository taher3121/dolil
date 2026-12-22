import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/verify', 'Verify Document'],
  ['/how-it-works', 'How It Works'],
  ['/about', 'About'],
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])

  const navClass = ({ isActive }) =>
    `block rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:text-emerald-800'}`

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800 antialiased">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-emerald-900">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-800 text-white">✓</span>
            DolilCheck
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {links.map(([to, label]) => <NavLink key={to} to={to} end className={navClass}>{label}</NavLink>)}
            <Link to="/login" className="ml-3 rounded-md bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900">Sign In</Link>
          </nav>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm md:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        {open && (
          <nav className="border-t border-slate-200 px-4 py-2 md:hidden">
            {links.map(([to, label]) => <NavLink key={to} to={to} end className={navClass}>{label}</NavLink>)}
            <NavLink to="/login" className={navClass}>Sign In</NavLink>
          </nav>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="bg-slate-900 text-slate-400">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm">
          <p className="font-semibold text-white">DolilCheck</p>
          <p className="mt-2 max-w-2xl">
            A prototype screening tool, not a government service. Results do not establish ownership or legal validity.
            Always confirm records with the relevant land office and sub-registry office, and consult a lawyer.
          </p>
          <p className="mt-6">© {new Date().getFullYear()} DolilCheck</p>
        </div>
      </footer>
    </div>
  )
}
