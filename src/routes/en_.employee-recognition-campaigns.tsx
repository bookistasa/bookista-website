import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { permanentRedirect } from "@/lib/blog";

// Old address of the English recognition guide; it now lives in the blog.
export const Route = createFileRoute("/en_/employee-recognition-campaigns")({
  server: {
    handlers: {
      GET: ({ request }) => permanentRedirect(request, "/en/blog/employee-recognition-campaigns"),
    },
  },
});
