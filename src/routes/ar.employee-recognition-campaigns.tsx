import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { permanentRedirect } from "@/lib/blog";

// Old address of the Arabic recognition guide; it now lives in the blog.
export const Route = createFileRoute("/ar/employee-recognition-campaigns")({
  server: {
    handlers: {
      GET: ({ request }) => permanentRedirect(request, "/ar/blog/employee-recognition-campaigns"),
    },
  },
});
