import type { PlatformTemplate } from "@majico-xyz/content-templates";
import type { CarouselIdea, SinglePostIdea } from "./render.js";
import type { AssetVariant } from "./platform-specs.js";
export interface TemplateAssetIdea {
    variant: AssetVariant;
    single?: SinglePostIdea;
    carousel?: CarouselIdea;
}
/**
 * Map a platform content template into a basic visual-asset idea.
 * We keep this intentionally simple and opinionated so that one template
 * produces a single canonical asset idea.
 */
export declare function templateToAssetIdea(template: PlatformTemplate): TemplateAssetIdea | null;
