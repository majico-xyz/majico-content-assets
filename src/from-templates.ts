import type {
  ContentTemplateType,
  PlatformTemplate,
} from "@majico-xyz/content-templates";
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
export function templateToAssetIdea(
  template: PlatformTemplate
): TemplateAssetIdea | null {
  const t: ContentTemplateType = template.type;

  if (
    t === "short_post" ||
    t === "tweet" ||
    t === "thread" ||
    t === "caption"
  ) {
    const headlineBlock = template.blocks.find(
      (b) => b.role === "hook" || b.role === "caption"
    );
    const bodyBlock = template.blocks.find((b) => b.role === "body");
    const ctaBlock = template.blocks.find((b) => b.role === "cta");
    const fallback =
      template.blocks[0]?.text ??
      template.useCase ??
      template.description ??
      template.name;

    const single: SinglePostIdea = {
      headline: headlineBlock?.text ?? fallback,
      body: bodyBlock?.text,
      cta: ctaBlock?.text,
      copy: undefined,
    };

    return {
      variant: "single_post",
      single,
    };
  }

  if (t === "carousel" || t === "carousel_script") {
    const slides: string[] =
      template.blocks.length > 0
        ? template.blocks.map((b) => b.text)
        : [template.useCase || template.description || template.name];
    const carousel: CarouselIdea = {
      slideCopy: slides,
    };
    return {
      variant: "carousel_slide",
      carousel,
    };
  }

  // comment_ladder and other future types can be added later; for now we skip them.
  return null;
}
