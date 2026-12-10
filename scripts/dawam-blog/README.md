# نشرة دوام → blog (automatic)

Every نشرة دوام post that goes out on Instagram gets its own story on the Bookista blog
(«مدونة بوكيستا», bookista.sa/ar/blog and /en/blog). The scheduled task «Dawam publisher» makes
the story about 45 minutes before the post, following the steps below, then posts on Instagram
with «حاب تعرف التفاصيل؟» and the story's link at the end of the caption.

## What one story is

- `src/content/dawam/<id>.json`: both languages in one file. The blog picks it up
  automatically (see `dawamStoriesFromFiles` in `src/lib/blog.ts`). Nothing else to edit.
- `public/blog/<id>.webp` and `.jpg`: the cover, 1600×838, the post's AI photo plus the
  Dawam logo, no text. Made with `banner.py`.

`<id>`: short English slug for the story, lowercase with hyphens, e.g. `riyadh-season-autumn-visitors`.
It must not already exist in `src/lib/blog.ts` or `src/content/dawam/`.

```json
{
  "id": "riyadh-season-autumn-visitors",
  "published": "2026-12-10",
  "tag": "local",
  "ar": {
    "title": "…", "excerpt": "…", "imageAlt": "…",
    "story": {
      "lead": "…",
      "sections": [{ "heading": "…", "paragraphs": ["…"] }, { "heading": "…", "bullets": ["…"] }],
      "sources": [{ "label": "الوئام، 6 ديسمبر 2026", "url": "https://…" }]
    }
  },
  "en": { "title": "…", "excerpt": "…", "imageAlt": "…", "story": { "lead": "…", "sections": [], "sources": [] } }
}
```

`tag` is one of: local, global, studies, ai, numbers, quotes, weird, health, growth
(محلي، عالمي، دراسات، ذكاء اصطناعي، أرقام، قالوا، غريبة، صحة، تطوير): the tag the post carried.

## Writing rules (copy the existing Dawam stories in `src/lib/blog.ts`)

- Open the source link and write only what it says. Check every number, name and date.
  Never stronger than the source. Add other trusted sources only if they say the same thing.
- Arabic written natively (never translated from English), clear and simple, everyday words,
  a spoken Saudi word only where it lands. Western digits (1.2 مليون، 195). No opinions, no questions.
- Title: the post's headline as one sentence (no nationality/country in it unless the post had one).
- Excerpt: one sentence that adds a detail, not a repeat of the title.
- Lead: the main fact in one or two sentences. Then 3 to 5 short sections with headings
  (the background, the numbers, what's notable, what it means for people at work if the
  source says so). Longer than the post so readers get more, but every line from the sources.
- Sources: label «<outlet>، <day month year>» in Arabic and «<outlet>, <Month day, year>» in English.
  In Arabic labels wrap any English title in U+2068 … U+2069.
- English: the same story written naturally in English.
- imageAlt: what the photo shows, plainly.

## Cover

Get the post's AI photo (without text): open the batch design canvas («Dawam — …»), find the
board titled with the post's slot (e.g. «Thu 10 Dec · 8:00 PM»), take the `/_blob/<id>` of the big
photo in its HTML (the largest image, about 1856×2304) and download it with `read_asset`. Then:

```
python3 scripts/dawam-blog/banner.py <photo file> <id> --focus-y 0.35
```

Look at `public/blog/<id>.jpg`. The subject must be visible and not cut; change `--focus-y`
(0 = top, 1 = bottom) and run again if needed. Pillow is the only requirement.

## Check and publish

```
npm ci            # first time
npx tsc --noEmit
NITRO_PRESET=node-server npx vite build
PORT=3311 node .output/server/index.mjs &   # then curl /ar/blog/<id> and /en/blog/<id> → 200
```

Commit only the JSON and the two cover files, message «Blog: نشرة دوام – <title in English>»,
and push to `main`. Amplify publishes the site in a few minutes.
