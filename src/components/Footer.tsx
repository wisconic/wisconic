import { SITE_TITLE } from '#/lib/site'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-start gap-2 px-4 py-5 pr-16 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-6 sm:pr-5">
        <p className="m-0">
          © {new Date().getFullYear()} {SITE_TITLE}
        </p>
        <p className="m-0 flex items-center gap-3">
          <a className="inline-flex items-center" href="https://github.com/wisconic">
            GitHub
          </a>
          <a className="inline-flex items-center" href="/rss.xml">
            RSS
          </a>
        </p>
      </div>
    </footer>
  )
}
