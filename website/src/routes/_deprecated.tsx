import { Outlet, createFileRoute } from "@tanstack/react-router";

// Pathless layout. `_deprecated` does not appear in public URLs.
// Child routes keep the old Docusaurus paths and redirect.
// `website/vercel.json` repeats the same redirects for production.
// Each child file links the original source and the commit that removed it.
export const Route = createFileRoute("/_deprecated")({
  component: DeprecatedLayout,
});

function DeprecatedLayout() {
  return <Outlet />;
}
