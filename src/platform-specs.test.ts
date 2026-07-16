import { describe, it, expect } from "vitest";
import {
  getAssetLayoutSpec,
  DEFAULT_SQUARE_SPEC,
  PLATFORM_ASSET_SPECS,
} from "./platform-specs.js";
import type { ContentPlatform } from "@majico-xyz/content-templates";

describe("platform-specs", () => {
  describe("DEFAULT_SQUARE_SPEC", () => {
    it("is 1080×1080", () => {
      expect(DEFAULT_SQUARE_SPEC).toEqual({ width: 1080, height: 1080 });
    });
  });

  describe("getAssetLayoutSpec", () => {
    it("returns platform spec for LinkedIn single_post", () => {
      const spec = getAssetLayoutSpec("LinkedIn", "single_post");
      expect(spec).toEqual(PLATFORM_ASSET_SPECS.LinkedIn.single_post);
    });

    it("returns platform spec for X single_post (landscape)", () => {
      const spec = getAssetLayoutSpec("X", "single_post");
      expect(spec).toEqual({ width: 1280, height: 720 });
    });

    it("returns platform spec for Instagram carousel_slide", () => {
      const spec = getAssetLayoutSpec("Instagram", "carousel_slide");
      expect(spec).toEqual({ width: 1080, height: 1350 });
    });

    it("returns DEFAULT_SQUARE_SPEC for platform not in PLATFORM_ASSET_SPECS", () => {
      const spec = getAssetLayoutSpec(
        "Unknown" as ContentPlatform,
        "single_post"
      );
      expect(spec).toEqual(DEFAULT_SQUARE_SPEC);
    });
  });
});
