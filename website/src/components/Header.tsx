import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { SITE_TITLE } from '#/lib/site'

const MENU_ID = 'site-menu'

function closeMenu() {
  const menu = document.getElementById(MENU_ID)
  if (menu instanceof HTMLElement && menu.matches(':popover-open')) {
    menu.hidePopover()
  }
}

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  useEffect(() => {
    closeMenu()
  }, [pathname])

  return (
    <header className="site-header">
      <div className="header-inner mx-auto flex w-full max-w-2xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-5 sm:py-5">
        <Link
          to="/"
          className="shrink-0 font-semibold tracking-tight text-foreground no-underline"
        >
          {SITE_TITLE}
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="menu-button"
            popoverTarget={MENU_ID}
            popoverTargetAction="toggle"
            aria-controls={MENU_ID}
            aria-label="Menu"
          >
            Menu
          </Button>
          <ul id={MENU_ID} className="site-menu" popover="auto">
            <li>
              <Link
                to="/"
                className="nav-link"
                activeOptions={{ exact: true }}
                activeProps={{ className: 'nav-link is-active' }}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="nav-link"
                activeProps={{ className: 'nav-link is-active' }}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/blog"
                search={{ tag: undefined }}
                className="nav-link"
                activeProps={{ className: 'nav-link is-active' }}
              >
                Blog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <Separator />
    </header>
  )
}
