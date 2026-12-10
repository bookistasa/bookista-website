import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { permanentRedirect } from "@/lib/blog";

// Old address of the appreciation programs guide; it now lives in the blog.
export const Route = createFileRoute("/employee-appreciation-programs-films-live-events")({
  server: {
    handlers: {
      GET: ({ request }) => permanentRedirect(request, "/en/blog/employee-appreciation-programs-films-live-events"),
    },
  },
});
