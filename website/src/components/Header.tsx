import { Link, useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { SITE_TITLE } from '#/lib/site'

const navLinkClass =
  'text-sm text-muted-foreground no-underline transition-colors hover:text-foreground'

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string
  onNavigate?: () => void
}) {
  return (
    <div className={cn('flex gap-4', className)}>
      <Link
        to="/"
        className={navLinkClass}
        activeOptions={{ exact: true }}
        activeProps={{ className: cn(navLinkClass, 'text-foreground') }}
        onClick={onNavigate}
      >
        Home
      </Link>
      <Link
        to="/about"
        className={navLinkClass}
        activeProps={{ className: cn(navLinkClass, 'text-foreground') }}
        onClick={onNavigate}
      >
        About
      </Link>
      <Link
        to="/blog"
        search={{ tag: undefined, sort: 'newest' }}
        className={navLinkClass}
        activeProps={{ className: cn(navLinkClass, 'text-foreground') }}
        onClick={onNavigate}
      >
        Blog
      </Link>
    </div>
  )
}

export function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header>
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5">
        <Link
          to="/"
          className="shrink-0 font-semibold tracking-tight text-foreground no-underline"
        >
          {SITE_TITLE}
        </Link>
        <nav aria-label="Primary" className="flex items-center">
          <NavLinks className="hidden sm:flex" />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  className="sm:hidden"
                  aria-label="Menu"
                />
              }
            >
              Menu
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Site pages
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Primary" className="px-4">
                <NavLinks
                  className="flex-col gap-3"
                  onNavigate={() => setMenuOpen(false)}
                />
              </nav>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
      <Separator />
    </header>
  )
}
