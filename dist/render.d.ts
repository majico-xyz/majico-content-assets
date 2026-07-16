/**
 * Orchestrate SVG → PNG (Sharp), ZIP (jszip), PDF (pdf-lib) for content assets.
 */
import type { BrandContextForAssets } from "./brand-context.js";
import type { AssetLayoutSpec } from "./platform-specs.js";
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
export declare function svgToPng(svg: string, layout?: AssetLayoutSpec): Promise<Buffer>;
/**
 * Generate SVG and PNG for each slide of a carousel. Caps at MAX_CAROUSEL_SLIDES.
 * @param idea - Carousel idea with slideCopy array
 * @param brand - Brand context (colors, fonts, logo)
 * @param layout - Optional layout spec for slide dimensions
 * @returns Arrays of SVG strings and PNG buffers, one per slide
 */
export declare function generateCarouselAssets(idea: CarouselIdea, brand: BrandContextForAssets, layout?: AssetLayoutSpec): Promise<{
    svgs: string[];
    pngs: Buffer[];
}>;
/**
 * Generate SVG and PNG for a single-image post.
 * @param idea - Single post idea (headline, body, cta or copy)
 * @param brand - Brand context (colors, fonts, logo)
 * @param layout - Optional layout spec for dimensions
 * @returns Single SVG string and PNG buffer
 */
export declare function generateSinglePostAssets(idea: SinglePostIdea, brand: BrandContextForAssets, layout?: AssetLayoutSpec): Promise<{
    svg: string;
    png: Buffer;
}>;
/**
 * Build a ZIP buffer containing slide-01.svg, slide-01.png, ... for each slide.
 * @param slides - Array of { svg, png } per slide
 * @returns ZIP file as Buffer
 */
export declare function buildZip(slides: {
    svg: string;
    png: Buffer;
}[]): Promise<Buffer>;
/**
 * Build a PDF with one page per PNG (1080×1080 points per page).
 * @param slides - Array of objects with png Buffer per slide
 * @returns PDF file as Buffer
 */
export declare function buildPdf(slides: {
    png: Buffer;
}[]): Promise<Buffer>;
