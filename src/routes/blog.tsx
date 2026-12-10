import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { permanentRedirect } from "@/lib/blog";

// Short address: bookista.sa/blog opens the Arabic blog home.
export const Route = createFileRoute("/blog")({
  server: {
    handlers: {
      GET: ({ request }) => permanentRedirect(request, "/ar/blog"),
    },
  },
});
