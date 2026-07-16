import { describe, it, expect } from "vitest";
import { postSpecToAssetIdea } from "./from-post-spec.js";
import type { PostSpec } from "@majico-xyz/content-plan";

describe("postSpecToAssetIdea", () => {
  const basePost: PostSpec = {
    id: "p1",
    platform: "LinkedIn",
    contentType: "short_post",
    templateName: "Template",
    templateIndex: 0,
    title: "Title",
    summary: "Summary",
    copy: {},
    schedule: {},
    status: "planned",
  };

  it("returns single_post variant for non-carousel content type", () => {
    const result = postSpecToAssetIdea(basePost);
    expect(result.variant).toBe("single_post");
    expect(result.single).toBeDefined();
    expect(result.single?.headline).toBe("Title");
    expect(result.single?.body).toBe("Summary");
  });

  it("uses copy.headline over title when present", () => {
    const result = postSpecToAssetIdea({
      ...basePost,
      copy: { headline: "Custom Headline", body: "Body" },
    });
    expect(result.single?.headline).toBe("Custom Headline");
    expect(result.single?.body).toBe("Body");
  });

  it("returns carousel_slide variant for carousel content type", () => {
    const result = postSpecToAssetIdea({
      ...basePost,
      contentType: "carousel",
      copy: { headline: "H", body: "B", cta: "CTA" },
    });
    expect(result.variant).toBe("carousel_slide");
    expect(result.carousel).toBeDefined();
    expect(result.carousel?.slideCopy).toEqual(["H", "B", "CTA"]);
  });

  it("falls back to title and summary when carousel copy is empty", () => {
    const result = postSpecToAssetIdea({
      ...basePost,
      contentType: "carousel",
      copy: {},
    });
    expect(result.carousel?.slideCopy).toEqual(["Title", "Summary"]);
  });
});
