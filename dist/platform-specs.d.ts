import type { ContentPlatform } from "@majico-xyz/content-templates";
/**
 * Logical variants for social content assets.
 * We intentionally keep this small; extend when we support more shapes.
 */
export type AssetVariant = "single_post" | "carousel_slide";
/** Basic layout specification for an asset template. */
export interface AssetLayoutSpec {
    width: number;
    height: number;
}
/** Default 1080×1080 square used when no platform-specific spec is provided. */
export declare const DEFAULT_SQUARE_SPEC: AssetLayoutSpec;
/**
 * Per-platform recommended sizes for non-video post templates.
 *
 * Values are chosen as pragmatic defaults based on current social image specs:
 * - LinkedIn: often 1:1 or 4:5; we start with 1080×1080 for simplicity.
 * - Instagram: 4:5 performs best; we use 1080×1350.
 * - X: landscape 16:9 or square; we start with 1280×720 for single post.
 * - Facebook: square 1080×1080 works well for feed posts.
 */
export declare const PLATFORM_ASSET_SPECS: Record<ContentPlatform, Record<AssetVariant, AssetLayoutSpec>>;
/**
 * Resolve a layout spec for a given platform + variant.
 * Falls back to DEFAULT_SQUARE_SPEC if a specific combo is missing.
 */
export declare function getAssetLayoutSpec(platform: ContentPlatform, variant: AssetVariant): AssetLayoutSpec;
