import type { PostSpec } from "@majico-xyz/content-plan";
import type { CarouselIdea, SinglePostIdea } from "./render.js";
import type { AssetVariant } from "./platform-specs.js";
export interface PostSpecAssetIdea {
    variant: AssetVariant;
    single?: SinglePostIdea;
    carousel?: CarouselIdea;
}
export declare function postSpecToAssetIdea(post: PostSpec): PostSpecAssetIdea;
