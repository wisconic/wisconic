import { Link } from '@tanstack/react-router'
import { SITE_TITLE } from '#/lib/site'

export function Header() {
  return (
    <header className="border-b border-[var(--line)]">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-5 py-5">
        <Link
          to="/"
          className="font-semibold tracking-tight text-[var(--ink)] no-underline"
        >
          {SITE_TITLE}
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            to="/"
            className="nav-link"
            activeOptions={{ exact: true }}
            activeProps={{ className: 'nav-link is-active' }}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="nav-link"
            activeProps={{ className: 'nav-link is-active' }}
          >
            About
          </Link>
          <Link
            to="/blog"
            className="nav-link"
            activeProps={{ className: 'nav-link is-active' }}
          >
            Blog
          </Link>
        </nav>
      </div>
    </header>
  )
}
