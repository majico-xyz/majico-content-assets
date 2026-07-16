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
export const DEFAULT_SQUARE_SPEC: AssetLayoutSpec = {
  width: 1080,
  height: 1080,
};

/**
 * Per-platform recommended sizes for non-video post templates.
 *
 * Values are chosen as pragmatic defaults based on current social image specs:
 * - LinkedIn: often 1:1 or 4:5; we start with 1080×1080 for simplicity.
 * - Instagram: 4:5 performs best; we use 1080×1350.
 * - X: landscape 16:9 or square; we start with 1280×720 for single post.
 * - Facebook: square 1080×1080 works well for feed posts.
 */
export const PLATFORM_ASSET_SPECS: Record<
  ContentPlatform,
  Record<AssetVariant, AssetLayoutSpec>
> = {
  LinkedIn: {
    single_post: { width: 1080, height: 1080 },
    carousel_slide: { width: 1080, height: 1080 },
  },
  Instagram: {
    single_post: { width: 1080, height: 1350 },
    carousel_slide: { width: 1080, height: 1350 },
  },
  X: {
    single_post: { width: 1280, height: 720 },
    carousel_slide: { width: 1280, height: 720 },
  },
  TikTok: {
    // TikTok is primarily video; for now we keep square for static experiments.
    single_post: { width: 1080, height: 1080 },
    carousel_slide: { width: 1080, height: 1080 },
  },
  Facebook: {
    single_post: { width: 1080, height: 1080 },
    carousel_slide: { width: 1080, height: 1080 },
  },
};

/**
 * Resolve a layout spec for a given platform + variant.
 * Falls back to DEFAULT_SQUARE_SPEC if a specific combo is missing.
 */
export function getAssetLayoutSpec(
  platform: ContentPlatform,
  variant: AssetVariant
): AssetLayoutSpec {
  const byPlatform = PLATFORM_ASSET_SPECS[platform];
  if (!byPlatform) return DEFAULT_SQUARE_SPEC;
  return byPlatform[variant] ?? DEFAULT_SQUARE_SPEC;
}
