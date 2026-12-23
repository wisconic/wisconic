import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
  useRouter,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { Analytics } from '@vercel/analytics/react'
import { Button } from '@/components/ui/button'
import { Footer } from '#/components/Footer'
import { Header } from '#/components/Header'
import { Page } from '#/components/Page'
import { pageHead } from '#/lib/seo'
import { SITE_DESCRIPTION, SITE_TITLE } from '#/lib/site'

import appCss from '../styles.css?url'

const THEME_INIT_SCRIPT = `(function(){try{var dark=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',dark);document.documentElement.style.colorScheme=dark?'dark':'light';}catch(e){}})();`

export const Route = createRootRoute({
  head: () => {
    const page = pageHead({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      path: '/',
    })

    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#2f6b45' },
        ...page.meta,
      ],
      links: [
        { rel: 'icon', href: '/favicon.svg' },
        { rel: 'stylesheet', href: appCss },
        { rel: 'alternate', type: 'application/rss+xml', href: '/rss.xml' },
        ...page.links,
      ],
    }
  },
  notFoundComponent: NotFound,
  errorComponent: RootError,
  shellComponent: RootDocument,
})

function NotFound() {
  return (
    <Page>
      <h1 className="m-0 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted-foreground">
        That URL is not on this site.{' '}
        <Link to="/">Go home</Link>
      </p>
    </Page>
  )
}

function RootError({ error }: { error: unknown }) {
  const router = useRouter()

  return (
    <Page>
      <h1 className="m-0 text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-muted-foreground">
        {error instanceof Error ? error.message : 'The page could not be loaded.'}
      </p>
      <p className="mt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void router.invalidate()
          }}
        >
          Try again
        </Button>
      </p>
    </Page>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <Analytics />
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
