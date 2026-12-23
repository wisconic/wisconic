import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/timeline")({
  beforeLoad: () => {
    throw redirect({
      to: "/blog/$slug",
      params: { slug: "overhaul" },
      statusCode: 308,
    });
  },
});
