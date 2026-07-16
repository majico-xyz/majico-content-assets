/**
 * Load brand context (palette, fonts, logo, product name) for a project to drive content-asset templates.
 * Reuses palette/font shape from guidelines; uses light theme for social assets by default.
 */
import type { ThemeTokens } from "@majico-xyz/palette";
/** Minimal token set for asset templates: light theme. */
export interface BrandContextForAssets {
    productName: string;
    tokensLight: Pick<ThemeTokens, "bg" | "text" | "textMuted" | "accent" | "accentOn" | "border">;
    headingFont: string;
    bodyFont: string;
    /** Data URL or raw SVG string for logo. */
    logoSvgDataUrl: string | null;
    /** Persisted creative asset for template injection. */
    heroImageUrl?: string | null;
}
/**
 * Load brand context using the service client (worker / background jobs).
 */
export declare function getBrandContextWithService(projectId: string): Promise<BrandContextForAssets | null>;
/**
 * Load project and brief to build BrandContextForAssets for content-asset rendering.
 * @param projectId - Project UUID
 * @returns BrandContextForAssets or null if project not found or Supabase unavailable
 */
export declare function getBrandContext(projectId: string): Promise<BrandContextForAssets | null>;
