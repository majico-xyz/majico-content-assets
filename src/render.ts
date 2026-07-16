/**
 * Orchestrate SVG → PNG (Sharp), ZIP (jszip), PDF (pdf-lib) for content assets.
 */

import sharp from "sharp";
import JSZip from "jszip";
import { PDFDocument } from "pdf-lib";
import { renderCarouselSlide, renderSinglePost } from "./svg-templates.js";
import type { BrandContextForAssets } from "./brand-context.js";
import type { AssetLayoutSpec } from "./platform-specs.js";

const DEFAULT_SLIDE_SIZE = 1080;
const MAX_CAROUSEL_SLIDES = 10;

/** Carousel idea: array of slide copy strings. */
export interface CarouselIdea {
  slideCopy: string[];
}

/** Single-post idea: headline, body, cta or copy. */
export interface SinglePostIdea {
  headline?: string;
  body?: string;
  cta?: string;
  copy?: string;
}

/**
 * Convert one SVG string to PNG buffer for social assets.
 * @param svg - Full SVG document string
 * @param layout - Optional layout spec to control output dimensions
 * @returns PNG buffer
 */
export async function svgToPng(
  svg: string,
  layout?: AssetLayoutSpec
): Promise<Buffer> {
  const image = sharp(Buffer.from(svg));
  if (layout) {
    return image
      .resize(layout.width, layout.height, {
        fit: "contain",
        withoutEnlargement: false,
      })
      .png()
      .toBuffer();
  }
  return image.resize(DEFAULT_SLIDE_SIZE, DEFAULT_SLIDE_SIZE).png().toBuffer();
}

/**
 * Generate SVG and PNG for each slide of a carousel. Caps at MAX_CAROUSEL_SLIDES.
 * @param idea - Carousel idea with slideCopy array
 * @param brand - Brand context (colors, fonts, logo)
 * @param layout - Optional layout spec for slide dimensions
 * @returns Arrays of SVG strings and PNG buffers, one per slide
 */
export async function generateCarouselAssets(
  idea: CarouselIdea,
  brand: BrandContextForAssets,
  layout?: AssetLayoutSpec
): Promise<{ svgs: string[]; pngs: Buffer[] }> {
  const slides = (idea.slideCopy ?? []).slice(0, MAX_CAROUSEL_SLIDES);
  if (slides.length === 0) {
    return { svgs: [], pngs: [] };
  }

  const effectiveLayout: AssetLayoutSpec | undefined = layout;
  const svgs = slides.map((copy, i) =>
    renderCarouselSlide(
      copy,
      brand,
      i,
      effectiveLayout ?? {
        width: DEFAULT_SLIDE_SIZE,
        height: DEFAULT_SLIDE_SIZE,
      }
    )
  );
  const pngs = await Promise.all(
    svgs.map((svg) => svgToPng(svg, effectiveLayout))
  );
  return { svgs, pngs };
}

/**
 * Generate SVG and PNG for a single-image post.
 * @param idea - Single post idea (headline, body, cta or copy)
 * @param brand - Brand context (colors, fonts, logo)
 * @param layout - Optional layout spec for dimensions
 * @returns Single SVG string and PNG buffer
 */
export async function generateSinglePostAssets(
  idea: SinglePostIdea,
  brand: BrandContextForAssets,
  layout?: AssetLayoutSpec
): Promise<{ svg: string; png: Buffer }> {
  const effectiveLayout: AssetLayoutSpec = layout ?? {
    width: DEFAULT_SLIDE_SIZE,
    height: DEFAULT_SLIDE_SIZE,
  };
  const svg = renderSinglePost(idea, brand, effectiveLayout);
  const png = await svgToPng(svg, layout);
  return { svg, png };
}

/**
 * Build a ZIP buffer containing slide-01.svg, slide-01.png, ... for each slide.
 * @param slides - Array of { svg, png } per slide
 * @returns ZIP file as Buffer
 */
export async function buildZip(
  slides: { svg: string; png: Buffer }[]
): Promise<Buffer> {
  const zip = new JSZip();
  slides.forEach((s, i) => {
    const n = String(i + 1).padStart(2, "0");
    zip.file(`slide-${n}.svg`, s.svg);
    zip.file(`slide-${n}.png`, s.png);
  });
  const blob = await zip.generateAsync({ type: "nodebuffer" });
  return Buffer.from(blob);
}

/**
 * Build a PDF with one page per PNG (1080×1080 points per page).
 * @param slides - Array of objects with png Buffer per slide
 * @returns PDF file as Buffer
 */
export async function buildPdf(slides: { png: Buffer }[]): Promise<Buffer> {
  const doc = await PDFDocument.create();
  for (const slide of slides) {
    const page = doc.addPage([DEFAULT_SLIDE_SIZE, DEFAULT_SLIDE_SIZE]);
    const img = await doc.embedPng(slide.png);
    page.drawImage(img, {
      x: 0,
      y: 0,
      width: DEFAULT_SLIDE_SIZE,
      height: DEFAULT_SLIDE_SIZE,
    });
  }
  return Buffer.from(await doc.save());
}
