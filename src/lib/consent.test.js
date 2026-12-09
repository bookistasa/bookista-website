import { beforeEach, expect, test } from "bun:test";
import { canTrack, needsAnswer, saveChoices } from "./consent";

const storage = new Map();
const target = new EventTarget();
globalThis.window = Object.assign(target, { consentAskEverywhere: true, gtag: () => {} });
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
};
Object.defineProperty(globalThis, "navigator", { value: { globalPrivacyControl: false }, configurable: true });

beforeEach(() => { storage.clear(); navigator.globalPrivacyControl = false; });

test("every visitor is asked and LinkedIn is blocked before advertising acceptance", async () => {
  expect(await needsAnswer(["analytics", "advertising"])).toBe(true);
  expect(await canTrack("advertising")).toBe(false);
});
test("analytics acceptance alone cannot permit advertising", async () => {
  saveChoices({ analytics: "granted", advertising: "denied" });
  expect(await canTrack("analytics")).toBe(true);
  expect(await canTrack("advertising")).toBe(false);
});
test("a choice hides the banner and withdrawal blocks later sends", async () => {
  saveChoices({ analytics: "granted", advertising: "granted" });
  expect(await needsAnswer(["analytics", "advertising"])).toBe(false);
  expect(await canTrack("advertising")).toBe(true);
  saveChoices({ advertising: "denied" });
  expect(await canTrack("advertising")).toBe(false);
});
test("browser privacy signals override saved acceptance", async () => {
  saveChoices({ analytics: "granted", advertising: "granted" });
  navigator.globalPrivacyControl = true;
  expect(await canTrack("advertising")).toBe(false);
});