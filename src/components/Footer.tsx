export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-2 px-5 py-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0">© {new Date().getFullYear()} Nic Lehman</p>
        <p className="m-0 flex gap-3">
          <a href="https://github.com/wisconic">GitHub</a>
          <a href="https://linkedin.com/in/niclehman">LinkedIn</a>
          <a href="/rss.xml">RSS</a>
        </p>
      </div>
    </footer>
  )
}
