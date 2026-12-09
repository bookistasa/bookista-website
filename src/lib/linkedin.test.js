import { describe, expect, test } from "bun:test";
import { LINKEDIN_PARTNER_ID, linkedinPageUrl } from "./linkedin";

describe("Bookista LinkedIn privacy rules", () => {
  test("uses the supplied partner ID", () => {
    expect(LINKEDIN_PARTNER_ID).toBe("8300449");
  });
  test("does not transmit contact information from query strings or fragments", () => {
    expect(linkedinPageUrl("https://bookista.sa/request-a-project?email=private@example.com&brief=confidential#phone=0551234567"))
      .toBe("https://bookista.sa/request-a-project");
  });
  test("redacts identifying path segments", () => {
    expect(linkedinPageUrl("https://bookista.sa/en/private%40example.com/0551234567"))
      .toBe("https://bookista.sa/en/redacted/redacted");
  });
  test("covers Arabic, English and future public pages", () => {
    for (const path of ["/", "/en", "/ar/employee-recognition-campaigns", "/en/employee-recognition-campaigns", "/future-page"]) {
      expect(linkedinPageUrl(`https://bookista.sa${path}`)).toBe(`https://bookista.sa${path}`);
    }
  });
  test("does not send token-bearing service pages", () => {
    expect(linkedinPageUrl("https://bookista.sa/email/unsubscribe?token=private")).toBeNull();
    expect(linkedinPageUrl("https://bookista.sa/api/public/project-request")).toBeNull();
  });
});