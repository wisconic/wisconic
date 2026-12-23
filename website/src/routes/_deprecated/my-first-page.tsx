import { createFileRoute, redirect } from "@tanstack/react-router";

// Original Docusaurus page: src/pages/my-first-page.js
// https://github.com/wisconic/wisconic/blob/b42f14ad393e3b72d6061c56cfe2d6e9ee9079c3/src/pages/my-first-page.js
// Removed in https://github.com/wisconic/wisconic/commit/cc4610d451ee83f8483c2511e63696dcf58bcb93
export const Route = createFileRoute("/_deprecated/my-first-page")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 307 });
  },
});
