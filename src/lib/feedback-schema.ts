import { z } from "zod";

export const QUOTE_OPTIONS = ["yes", "yes_anonymous", "no"] as const;
export type QuotePermission = (typeof QUOTE_OPTIONS)[number];

export const COMMENT_MAX = 3000;
export const MAX_REFERRALS = 2;

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

export const referralSchema = z.object({
  name: optionalText(120),
  company: optionalText(150),
  contact: optionalText(200),
});

export const feedbackSchema = z.object({
  project: optionalText(200),
  clientCompany: optionalText(200),
  score: z.number().int().min(0).max(10),
  commentOriginal: z.string().trim().min(1).max(COMMENT_MAX),
  commentFinal: z.string().trim().min(1).max(COMMENT_MAX),
  usedAiPolish: z.boolean(),
  usedVoice: z.boolean(),
  quotePermission: z.enum(QUOTE_OPTIONS),
  contactName: optionalText(150),
  contactTitle: optionalText(150),
  upcomingProjects: optionalText(2000),
  referrals: z.array(referralSchema).max(MAX_REFERRALS).optional().default([]),
  mayMentionName: z.boolean().optional().default(false),
  language: z.enum(["en", "ar"]),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

/** Referral questions are only asked of clients who scored 7 to 10. */
export function canRefer(score: number | null | undefined): boolean {
  return typeof score === "number" && score >= 7 && score <= 10;
}

/** Reads the prefilled score from the emailed link; anything outside 0-10 is ignored. */
export function parseScore(value: unknown): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
  return Number.isInteger(n) && n >= 0 && n <= 10 ? n : null;
}

/** Drops answers the client was never asked, so stored data matches what they saw. */
export function normalizeFeedback(input: FeedbackInput): FeedbackInput {
  const named = input.quotePermission === "yes";
  const referrals = canRefer(input.score)
    ? input.referrals.filter((r) => r.name || r.company || r.contact)
    : [];
  return {
    ...input,
    contactName: named ? input.contactName : "",
    contactTitle: named ? input.contactTitle : "",
    referrals,
    mayMentionName: referrals.length > 0 ? input.mayMentionName : false,
  };
}

const normalizeWords = (text: string): string[] =>
  text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

/** Share of words two texts have in common, in order (0 = nothing, 1 = same words). */
export function wordSimilarity(a: string, b: string): number {
  const x = normalizeWords(a);
  const y = normalizeWords(b);
  if (x.length === 0 || y.length === 0) return x.length === y.length ? 1 : 0;
  let prev = new Array<number>(y.length + 1).fill(0);
  for (const wx of x) {
    const row = [0];
    y.forEach((wy, j) => {
      row.push(wx === wy ? (prev[j] ?? 0) + 1 : Math.max(prev[j + 1] ?? 0, row[j] ?? 0));
    });
    prev = row;
  }
  return (2 * (prev[y.length] ?? 0)) / (x.length + y.length);
}

/** A polish that keeps more than 90% of the original wording is treated as "nothing changed" and retried. */
export const POLISH_UNCHANGED_THRESHOLD = 0.9;
export function isNearlyUnchanged(original: string, polished: string): boolean {
  return wordSimilarity(original, polished) > POLISH_UNCHANGED_THRESHOLD;
}
