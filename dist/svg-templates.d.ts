/**
 * SVG string builders for carousel slide and single-image post.
 * Filled from slide copy + BrandContextForAssets and a layout spec.
 */
import type { BrandContextForAssets } from "./brand-context.js";
import type { AssetLayoutSpec } from "./platform-specs.js";
/**
 * Build one carousel slide SVG. Uses brand tokens, heading font, optional logo.
 * @param slideCopy - One string per slide (headline, bullets, or CTA); truncated to 500 chars
 * @param brand - Brand context (colors, fonts, logo)
 * @param index - Slide index (for future use; not rendered in output)
 * @param layout - Width/height for the slide
 * @returns Full SVG document string
 */
export declare function renderCarouselSlide(slideCopy: string, brand: BrandContextForAssets, index: number, layout?: AssetLayoutSpec): string;
/**
 * Build single-image post SVG from headline, body, cta (or single copy).
 * @param idea - Headline, body, cta and/or copy; lengths truncated to safe limits
 * @param brand - Brand context (colors, fonts, logo)
 * @param layout - Width/height for the post
 * @returns Full SVG document string
 */
export declare function renderSinglePost(idea: {
    headline?: string;
    body?: string;
    cta?: string;
    copy?: string;
}, brand: BrandContextForAssets, layout?: AssetLayoutSpec): string;
