import { describe, it, expect } from "vitest";
import {
  buildZip,
  buildPdf,
  svgToPng,
  generateCarouselAssets,
  generateSinglePostAssets,
} from "./render.js";
import type { CarouselIdea } from "./render.js";
import { renderCarouselSlide } from "./svg-templates.js";
import type { BrandContextForAssets } from "./brand-context.js";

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

/** Minimal valid SVG for Sharp to rasterize. */
const minimalSvg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080"><rect width="1080" height="1080" fill="white"/></svg>';

describe("buildZip", () => {
  it("returns a buffer with at least one file per slide (svg + png)", async () => {
    const slideSvg = renderCarouselSlide("Slide 1", minimalBrand, 0);
    const png = await svgToPng(slideSvg);
    const zip = await buildZip([{ svg: slideSvg, png }]);
    expect(zip.length).toBeGreaterThan(0);
    expect(Buffer.isBuffer(zip)).toBe(true);
  });

  it("includes multiple slides as slide-01, slide-02, ...", async () => {
    const slides = [
      {
        svg: renderCarouselSlide("One", minimalBrand, 0),
        png: await svgToPng(minimalSvg),
      },
      {
        svg: renderCarouselSlide("Two", minimalBrand, 1),
        png: await svgToPng(minimalSvg),
      },
    ];
    const zip = await buildZip(slides);
    expect(zip.length).toBeGreaterThan(100);
  });
});

describe("buildPdf", { timeout: 60_000 }, () => {
  it("returns a buffer with at least one page", async () => {
    const png = await svgToPng(minimalSvg);
    const pdf = await buildPdf([{ png }]);
    expect(pdf.length).toBeGreaterThan(0);
    expect(Buffer.isBuffer(pdf)).toBe(true);
    expect(pdf.subarray(0, 5).toString("latin1")).toBe("%PDF-");
  });

  it("creates multiple pages for multiple slides", async () => {
    const png = await svgToPng(minimalSvg);
    const pdf = await buildPdf([{ png }, { png }]);
    expect(pdf.length).toBeGreaterThan(200);
  });
});

describe("svgToPng", () => {
  it("returns a PNG buffer for valid SVG", async () => {
    const png = await svgToPng(minimalSvg);
    expect(Buffer.isBuffer(png)).toBe(true);
    expect(png.length).toBeGreaterThan(0);
    expect(png[0]).toBe(0x89);
    expect(png[1]).toBe(0x50);
    expect(png[2]).toBe(0x4e);
  });
});

describe("generateCarouselAssets", () => {
  it("returns empty svgs and pngs when slideCopy is empty", async () => {
    const out = await generateCarouselAssets({ slideCopy: [] }, minimalBrand);
    expect(out.svgs).toEqual([]);
    expect(out.pngs).toEqual([]);
  });

  it("returns empty svgs and pngs when slideCopy is undefined (nullish coalescing)", async () => {
    const idea = { slideCopy: undefined } as unknown as CarouselIdea;
    const out = await generateCarouselAssets(idea, minimalBrand);
    expect(out.svgs).toEqual([]);
    expect(out.pngs).toEqual([]);
  });

  it("returns one SVG and one PNG per slide", async () => {
    const out = await generateCarouselAssets(
      { slideCopy: ["Slide A", "Slide B", "Slide C"] },
      minimalBrand
    );
    expect(out.svgs).toHaveLength(3);
    expect(out.pngs).toHaveLength(3);
    expect(out.svgs[0]).toContain("Slide A");
  });
});

describe("generateSinglePostAssets", () => {
  it("returns one SVG and one PNG", async () => {
    const out = await generateSinglePostAssets(
      { headline: "Hi", body: "Body", cta: "CTA" },
      minimalBrand
    );
    expect(out.svg).toContain("Hi");
    expect(out.svg).toContain("Body");
    expect(Buffer.isBuffer(out.png)).toBe(true);
    expect(out.png.length).toBeGreaterThan(0);
  });
});
