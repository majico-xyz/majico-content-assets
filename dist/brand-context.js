/**
 * Load brand context (palette, fonts, logo, product name) for a project to drive content-asset templates.
 * Reuses palette/font shape from guidelines; uses light theme for social assets by default.
 */
import { createClient, createServiceClient } from "@majico-xyz/supabase";
import { getProjectAssetUrl } from "@majico-xyz/project-assets";
import { getTemplateById } from "@majico-xyz/data";
const DEFAULT_TOKENS_LIGHT = {
    bg: "#ffffff",
    text: "#1e293b",
    textMuted: "#64748b",
    accent: "#2563eb",
    accentOn: "#ffffff",
    border: "#e2e8f0",
};
async function loadBrandContextFromRow(supabase, projectId, project) {
    const { data: briefs } = await supabase
        .from("briefs")
        .select("product_name")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false })
        .limit(1);
    const productName = briefs?.[0]?.product_name ??
        "Brand";
    let tokensLight = DEFAULT_TOKENS_LIGHT;
    const palette = project.palette_tokens;
    if (palette?.light && typeof palette.light === "object") {
        const light = palette.light;
        tokensLight = {
            bg: light.bg ?? DEFAULT_TOKENS_LIGHT.bg,
            text: light.text ?? DEFAULT_TOKENS_LIGHT.text,
            textMuted: light.textMuted ?? DEFAULT_TOKENS_LIGHT.textMuted,
            accent: light.accent ?? DEFAULT_TOKENS_LIGHT.accent,
            accentOn: light.accentOn ?? DEFAULT_TOKENS_LIGHT.accentOn,
            border: light.border ?? DEFAULT_TOKENS_LIGHT.border,
        };
    }
    const headingFont = typeof project.heading_font === "string" && project.heading_font.trim()
        ? project.heading_font.trim()
        : "system-ui";
    const bodyFont = typeof project.body_font === "string" && project.body_font.trim()
        ? project.body_font.trim()
        : "system-ui";
    let logoSvgDataUrl = null;
    if (project.logo_svg && typeof project.logo_svg === "string") {
        const svg = project.logo_svg.trim();
        logoSvgDataUrl = svg.startsWith("data:")
            ? svg
            : `data:image/svg+xml,${encodeURIComponent(svg)}`;
    }
    else if (project.selected_logo_template_id) {
        const template = getTemplateById(project.selected_logo_template_id);
        if (template?.svg) {
            logoSvgDataUrl = `data:image/svg+xml,${encodeURIComponent(template.svg)}`;
        }
    }
    const heroImageUrl = await getProjectAssetUrl(supabase, projectId, "hero");
    return {
        productName,
        tokensLight,
        headingFont,
        bodyFont,
        logoSvgDataUrl,
        heroImageUrl,
    };
}
/**
 * Load brand context using the service client (worker / background jobs).
 */
export async function getBrandContextWithService(projectId) {
    const supabase = createServiceClient();
    if (!supabase)
        return null;
    const { data: project, error } = await supabase
        .from("projects")
        .select("palette_tokens, heading_font, body_font, logo_svg, selected_logo_template_id")
        .eq("id", projectId)
        .single();
    if (error || !project)
        return null;
    return loadBrandContextFromRow(supabase, projectId, project);
}
/**
 * Load project and brief to build BrandContextForAssets for content-asset rendering.
 * @param projectId - Project UUID
 * @returns BrandContextForAssets or null if project not found or Supabase unavailable
 */
export async function getBrandContext(projectId) {
    const supabase = await createClient();
    if (!supabase)
        return null;
    const { data: project, error } = await supabase
        .from("projects")
        .select("palette_tokens, heading_font, body_font, logo_svg, selected_logo_template_id")
        .eq("id", projectId)
        .single();
    if (error || !project)
        return null;
    return loadBrandContextFromRow(supabase, projectId, project);
}
