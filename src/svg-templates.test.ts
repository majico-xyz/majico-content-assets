import { describe, it, expect } from "vitest";
import { renderCarouselSlide, renderSinglePost } from "./svg-templates.js";
import type { BrandContextForAssets } from "./brand-context.js";
import { DEFAULT_SQUARE_SPEC } from "./platform-specs.js";

const minimalBrand: BrandContextForAssets = {
  productName: "Test",
  tokensLight: {
    bg: "#ffffff",
    text: "#1e293b",
    textMuted: "#64748b",
    accent: "#2563eb",
    accentOn: "#ffffff",
    border: "#e2e8f0",
  },
  headingFont: "Inter",
  bodyFont: "Inter",
  logoSvgDataUrl: null,
};

describe("renderCarouselSlide", () => {
  it("returns valid SVG with viewBox 0 0 1080 1080", () => {
    const svg = renderCarouselSlide(
      "Hello world",
      minimalBrand,
      0,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain('viewBox="0 0 1080 1080"');
    expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(svg).toContain("Hello world");
    expect(svg).toContain('fill="#1e293b"');
    expect(svg).toContain('fill="#ffffff"');
  });

  it("escapes XML in slide copy", () => {
    const svg = renderCarouselSlide(
      'A <script> & "quotes"',
      minimalBrand,
      0,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).not.toContain("<script>");
    expect(svg).toContain("&lt;");
    expect(svg).toContain("&amp;");
    expect(svg).toContain("&quot;");
  });

  it("includes logo image when logoSvgDataUrl is set", () => {
    const brandWithLogo: BrandContextForAssets = {
      ...minimalBrand,
      logoSvgDataUrl: "data:image/svg+xml,%3Csvg%3E%3C/svg%3E",
    };
    const svg = renderCarouselSlide(
      "Slide",
      brandWithLogo,
      0,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain("<image ");
    expect(svg).toContain('href="');
  });

  it("truncates slide copy to 80 chars with ellipsis when longer", () => {
    const long = "a".repeat(100);
    const svg = renderCarouselSlide(long, minimalBrand, 0, DEFAULT_SQUARE_SPEC);
    expect(svg).toContain("…");
    expect(svg).not.toContain("a".repeat(81));
  });
});

describe("renderSinglePost", () => {
  it("returns valid SVG with headline, body, cta", () => {
    const svg = renderSinglePost(
      { headline: "Title", body: "Body text", cta: "Learn more" },
      minimalBrand,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain('viewBox="0 0 1080 1080"');
    expect(svg).toContain("Title");
    expect(svg).toContain("Body text");
    expect(svg).toContain("Learn more");
  });

  it("uses copy as fallback for headline when headline missing", () => {
    const svg = renderSinglePost(
      { copy: "Only copy" },
      minimalBrand,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain("Only copy");
  });

  it("escapes XML in idea fields", () => {
    const svg = renderSinglePost(
      { headline: "A & B <test>", body: '"quoted"' },
      minimalBrand,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain("&amp;");
    expect(svg).toContain("&lt;");
    expect(svg).toContain("&quot;");
  });

  it("includes logo image when logoSvgDataUrl is set", () => {
    const brandWithLogo: BrandContextForAssets = {
      ...minimalBrand,
      logoSvgDataUrl: "data:image/svg+xml,<svg/>",
    };
    const svg = renderSinglePost(
      { headline: "H", body: "B", cta: "C" },
      brandWithLogo,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain("<image ");
    expect(svg).toContain('href="');
  });

  it("renders body only when headline and cta empty", () => {
    const svg = renderSinglePost(
      { body: "Body only text" },
      minimalBrand,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain("Body only text");
  });

  it("renders cta only when headline and body empty", () => {
    const svg = renderSinglePost(
      { copy: "Intro", cta: "Sign up" },
      minimalBrand,
      DEFAULT_SQUARE_SPEC
    );
    expect(svg).toContain("Sign up");
  });

  it("supports non-square layout via spec", () => {
    const tallSpec = { width: 1080, height: 1350 };
    const svg = renderSinglePost(
      { headline: "Tall", body: "Vertical layout", cta: "CTA" },
      minimalBrand,
      tallSpec
    );
    expect(svg).toContain('viewBox="0 0 1080 1350"');
  });
});
