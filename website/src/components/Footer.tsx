import { Separator } from "@/components/ui/separator";
import { SITE_TITLE } from "#/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto">
      <Separator />
      <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-muted-foreground sm:px-5">
        <p className="m-0">
          © {new Date().getFullYear()} {SITE_TITLE}
        </p>
        <p className="m-0 flex flex-wrap items-center gap-3">
          <a className="no-underline hover:text-foreground" href="https://github.com/wisconic">
            GitHub
          </a>
          <a className="no-underline hover:text-foreground" href="/rss.xml">
            RSS
          </a>
        </p>
      </div>
    </footer>
  );
}
