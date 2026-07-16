import type { PostSpec } from "@majico-xyz/content-plan";
import type { CarouselIdea, SinglePostIdea } from "./render.js";
import type { AssetVariant } from "./platform-specs.js";
import type { ContentTemplateType } from "@majico-xyz/content-templates";

export interface PostSpecAssetIdea {
  variant: AssetVariant;
  single?: SinglePostIdea;
  carousel?: CarouselIdea;
}

function isCarouselType(t: ContentTemplateType): boolean {
  return t === "carousel" || t === "carousel_script";
}

export function postSpecToAssetIdea(post: PostSpec): PostSpecAssetIdea {
  if (isCarouselType(post.contentType)) {
    const headline = post.copy.headline || post.title;
    const body = post.copy.body || post.summary;
    const cta = post.copy.cta;
    const caption = post.copy.caption;

    const slides: string[] = [];
    if (headline) slides.push(headline);
    if (body) slides.push(body);
    if (cta) slides.push(cta);
    if (caption) slides.push(caption);

    if (slides.length === 0) {
      slides.push(post.title);
    }

    const carousel: CarouselIdea = {
      slideCopy: slides,
    };
    return {
      variant: "carousel_slide",
      carousel,
    };
  }

  const single: SinglePostIdea = {
    headline: post.copy.headline || post.title,
    body: post.copy.body || post.summary,
    cta: post.copy.cta,
    copy: post.copy.caption,
  };

  return {
    variant: "single_post",
    single,
  };
}
