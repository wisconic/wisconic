export function Page({ children }: { children: React.ReactNode }) {
  return (
    <main
      id="main"
      className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-5 sm:py-12"
    >
      {children}
    </main>
  )
}
