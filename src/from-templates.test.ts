import { describe, it, expect } from "vitest";
import type { PlatformTemplate } from "@majico-xyz/content-templates";
import { templateToAssetIdea } from "./from-templates.js";

describe("templateToAssetIdea", () => {
  const baseTemplate: PlatformTemplate = {
    platform: "LinkedIn",
    type: "short_post",
    name: "Test template",
    description: "Desc",
    useCase: "Use case",
    blocks: [],
    recommendedLength: undefined,
    hashtagsHint: undefined,
    cadenceHint: undefined,
  };

  it("maps short_post to single_post idea with headline/body/cta when present", () => {
    const tpl: PlatformTemplate = {
      ...baseTemplate,
      type: "short_post",
      blocks: [
        { role: "hook", text: "Hook", note: undefined },
        { role: "body", text: "Body copy", note: undefined },
        { role: "cta", text: "Call to action", note: undefined },
      ],
    };
    const idea = templateToAssetIdea(tpl);
    expect(idea).not.toBeNull();
    expect(idea!.variant).toBe("single_post");
    expect(idea!.single?.headline).toBe("Hook");
    expect(idea!.single?.body).toBe("Body copy");
    expect(idea!.single?.cta).toBe("Call to action");
  });

  it("falls back to first block or metadata when headline missing", () => {
    const tpl: PlatformTemplate = {
      ...baseTemplate,
      type: "short_post",
      blocks: [{ role: "body", text: "Only body", note: undefined }],
    };
    const idea = templateToAssetIdea(tpl);
    expect(idea).not.toBeNull();
    expect(idea!.single?.headline).toBe("Only body");
  });

  it("maps carousel to carousel_slide with slideCopy derived from blocks", () => {
    const tpl: PlatformTemplate = {
      ...baseTemplate,
      type: "carousel",
      blocks: [
        { role: "hook", text: "Slide 1", note: undefined },
        { role: "body", text: "Slide 2", note: undefined },
      ],
    };
    const idea = templateToAssetIdea(tpl);
    expect(idea).not.toBeNull();
    expect(idea!.variant).toBe("carousel_slide");
    expect(idea!.carousel?.slideCopy).toEqual(["Slide 1", "Slide 2"]);
  });

  it("returns null for unsupported template types", () => {
    const tpl: PlatformTemplate = {
      ...baseTemplate,
      type: "comment_ladder",
    };
    const idea = templateToAssetIdea(tpl);
    expect(idea).toBeNull();
  });
});
