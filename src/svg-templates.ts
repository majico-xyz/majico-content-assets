/**
 * SVG string builders for carousel slide and single-image post.
 * Filled from slide copy + BrandContextForAssets and a layout spec.
 */

import type { BrandContextForAssets } from "./brand-context.js";
import type { AssetLayoutSpec } from "./platform-specs.js";
import { DEFAULT_SQUARE_SPEC } from "./platform-specs.js";

/**
 * Escape XML/SVG special characters so text is safe inside attributes or text nodes.
 * @param s - Raw string
 * @returns Escaped string (&, <, >, ")
 */
function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Build one carousel slide SVG. Uses brand tokens, heading font, optional logo.
 * @param slideCopy - One string per slide (headline, bullets, or CTA); truncated to 500 chars
 * @param brand - Brand context (colors, fonts, logo)
 * @param index - Slide index (for future use; not rendered in output)
 * @param layout - Width/height for the slide
 * @returns Full SVG document string
 */
export function renderCarouselSlide(
  slideCopy: string,
  brand: BrandContextForAssets,
  index: number,
  layout?: AssetLayoutSpec
): string {
  const effectiveLayout = layout ?? DEFAULT_SQUARE_SPEC;
  const W = effectiveLayout.width;
  const H = effectiveLayout.height;
  const safe = escapeXml(slideCopy.trim().slice(0, 500));
  const logoBlock = brand.logoSvgDataUrl
    ? `<image href="${escapeXml(
        brand.logoSvgDataUrl
      )}" x="${W - 320}" y="${H - 100}" width="200" height="80" preserveAspectRatio="xMidYMid meet"/>`
    : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${escapeXml(brand.tokensLight.bg)}"/>
  <g font-family="${escapeXml(brand.headingFont)}, system-ui, sans-serif" fill="${escapeXml(brand.tokensLight.text)}">
    <text x="80" y="420" font-size="56" font-weight="700" fill="${escapeXml(brand.tokensLight.text)}">${safe.length > 80 ? escapeXml(slideCopy.trim().slice(0, 80)) + "…" : safe}</text>
  </g>
  ${logoBlock}
</svg>`;
}

/**
 * Build single-image post SVG from headline, body, cta (or single copy).
 * @param idea - Headline, body, cta and/or copy; lengths truncated to safe limits
 * @param brand - Brand context (colors, fonts, logo)
 * @param layout - Width/height for the post
 * @returns Full SVG document string
 */
export function renderSinglePost(
  idea: { headline?: string; body?: string; cta?: string; copy?: string },
  brand: BrandContextForAssets,
  layout?: AssetLayoutSpec
): string {
  const effectiveLayout = layout ?? DEFAULT_SQUARE_SPEC;
  const W = effectiveLayout.width;
  const H = effectiveLayout.height;
  const headline = (idea.headline ?? idea.copy ?? "").trim().slice(0, 120);
  const body = (idea.body ?? "").trim().slice(0, 400);
  const cta = (idea.cta ?? "").trim().slice(0, 60);

  const logoBlock = brand.logoSvgDataUrl
    ? `<image href="${escapeXml(
        brand.logoSvgDataUrl
      )}" x="${W - 320}" y="${H - 100}" width="200" height="80" preserveAspectRatio="xMidYMid meet"/>`
    : "";

  const headlineLine = headline
    ? `<text x="80" y="${H * 0.35}" font-size="52" font-weight="700" fill="${escapeXml(
        brand.tokensLight.text
      )}">${escapeXml(headline)}</text>`
    : "";
  const bodyLine = body
    ? `<text x="80" y="${H * 0.45}" font-size="36" fill="${escapeXml(
        brand.tokensLight.textMuted
      )}">${escapeXml(body)}</text>`
    : "";
  const ctaLine = cta
    ? `<text x="80" y="${H * 0.6}" font-size="40" font-weight="600" fill="${escapeXml(
        brand.tokensLight.accent
      )}">${escapeXml(cta)}</text>`
    : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${escapeXml(brand.tokensLight.bg)}"/>
  <g font-family="${escapeXml(brand.bodyFont)}, system-ui, sans-serif">
    ${headlineLine}
    ${bodyLine}
    ${ctaLine}
  </g>
  ${logoBlock}
</svg>`;
}
