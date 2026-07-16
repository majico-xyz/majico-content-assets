/**
 * Map a platform content template into a basic visual-asset idea.
 * We keep this intentionally simple and opinionated so that one template
 * produces a single canonical asset idea.
 */
export function templateToAssetIdea(template) {
    const t = template.type;
    if (t === "short_post" ||
        t === "tweet" ||
        t === "thread" ||
        t === "caption") {
        const headlineBlock = template.blocks.find((b) => b.role === "hook" || b.role === "caption");
        const bodyBlock = template.blocks.find((b) => b.role === "body");
        const ctaBlock = template.blocks.find((b) => b.role === "cta");
        const fallback = template.blocks[0]?.text ??
            template.useCase ??
            template.description ??
            template.name;
        const single = {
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
        const slides = template.blocks.length > 0
            ? template.blocks.map((b) => b.text)
            : [template.useCase || template.description || template.name];
        const carousel = {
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
