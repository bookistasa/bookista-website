import { describe, expect, test } from "bun:test";
import { canRefer, feedbackSchema, isNearlyUnchanged, normalizeFeedback, parseScore } from "./feedback-schema";

const base = {
  score: 10,
  commentOriginal: "They made our values visible.",
  commentFinal: "They made our values visible.",
  usedAiPolish: false,
  usedVoice: false,
  quotePermission: "yes",
  language: "en",
};

describe("client feedback rules", () => {
  test("referrals are asked only for scores 7 to 10", () => {
    expect(canRefer(6)).toBe(false);
    expect(canRefer(7)).toBe(true);
    expect(canRefer(8)).toBe(true);
    expect(canRefer(10)).toBe(true);
    expect(canRefer(null)).toBe(false);
  });

  test("score is required and must be 0 to 10", () => {
    expect(feedbackSchema.safeParse({ ...base, score: undefined }).success).toBe(false);
    expect(feedbackSchema.safeParse({ ...base, score: 11 }).success).toBe(false);
    expect(feedbackSchema.safeParse({ ...base, score: -1 }).success).toBe(false);
    expect(feedbackSchema.safeParse({ ...base, score: 0 }).success).toBe(true);
  });

  test("the comment is required", () => {
    expect(feedbackSchema.safeParse({ ...base, commentFinal: "   " }).success).toBe(false);
  });

  test("at most two referrals are accepted", () => {
    const three = [{ name: "A" }, { name: "B" }, { name: "C" }];
    expect(feedbackSchema.safeParse({ ...base, referrals: three }).success).toBe(false);
  });

  test("prefilled score from the link ignores out-of-range values", () => {
    expect(parseScore("9")).toBe(9);
    expect(parseScore(0)).toBe(0);
    expect(parseScore("11")).toBe(null);
    expect(parseScore("abc")).toBe(null);
    expect(parseScore(undefined)).toBe(null);
  });

  test("referrals from a score below 7 and names without full permission are dropped", () => {
    const parsed = feedbackSchema.parse({
      ...base,
      score: 6,
      quotePermission: "yes_anonymous",
      contactName: "Sara",
      contactTitle: "HR Lead",
      referrals: [{ name: "Omar" }],
      mayMentionName: true,
    });
    const out = normalizeFeedback(parsed);
    expect(out.referrals).toEqual([]);
    expect(out.mayMentionName).toBe(false);
    expect(out.contactName).toBe("");
    expect(out.contactTitle).toBe("");
  });
});

describe("upcoming project details", () => {
  test("stores the client's free-text answer without adding service labels", () => {
    const parsed = feedbackSchema.parse({ ...base, upcomingProjects: "A campaign and an annual report" });
    expect(normalizeFeedback(parsed).upcomingProjects).toBe("A campaign and an annual report");
  });
});

describe("polish must visibly change the text", () => {
  const spoken =
    "so yeah um honestly the team was great, they were really responsive, and the video was shown at our town hall and people really liked it";

  test("identical or punctuation-only changes count as unchanged", () => {
    expect(isNearlyUnchanged(spoken, spoken)).toBe(true);
    expect(isNearlyUnchanged(spoken, spoken.replace(/,/g, ".").toUpperCase())).toBe(true);
    expect(isNearlyUnchanged("الفريق كان متعاون وسلّموا في الوقت", "الفريق كان متعاون، وسلموا في الوقت.")).toBe(true);
  });

  test("a swap of one or two words in a long answer still counts as unchanged", () => {
    expect(isNearlyUnchanged(spoken, spoken.replace("really liked", "loved"))).toBe(true);
  });

  test("a real rewrite counts as changed", () => {
    const quote = "The team was responsive, and the video they made was a hit at our town hall.";
    expect(isNearlyUnchanged(spoken, quote)).toBe(false);
  });
});
