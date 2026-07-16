function isCarouselType(t) {
    return t === "carousel" || t === "carousel_script";
}
export function postSpecToAssetIdea(post) {
    if (isCarouselType(post.contentType)) {
        const headline = post.copy.headline || post.title;
        const body = post.copy.body || post.summary;
        const cta = post.copy.cta;
        const caption = post.copy.caption;
        const slides = [];
        if (headline)
            slides.push(headline);
        if (body)
            slides.push(body);
        if (cta)
            slides.push(cta);
        if (caption)
            slides.push(caption);
        if (slides.length === 0) {
            slides.push(post.title);
        }
        const carousel = {
            slideCopy: slides,
        };
        return {
            variant: "carousel_slide",
            carousel,
        };
    }
    const single = {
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
