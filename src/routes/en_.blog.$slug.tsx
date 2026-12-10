import { createFileRoute, notFound } from "@tanstack/react-router";
import { StoryArticle, storyHead } from "@/components/site/StoryArticle";
import { findStory } from "@/lib/blog";

// Short blog stories (e.g. نشرة دوام) written as data in src/lib/blog.ts.
// Guides with their own route files keep those pages.
export const Route = createFileRoute("/en_/blog/$slug")({
  loader: ({ params }) => {
    const post = findStory("en", params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => (loaderData ? storyHead(loaderData) : {}),
  component: StoryPage,
});

function StoryPage() {
  const post = Route.useLoaderData();
  return <StoryArticle post={post} />;
}
