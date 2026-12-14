// Serves the static site in public/ and sends www to the bare domain.
// /api/checkup is the library check-up (see checkup.js).
import { handleCheckup } from "./checkup.js";

// Analytics: add Umami and Ahrefs Web Analytics to every HTML page as it is
// served, so the generated pages themselves never need hand edits.
const TRACKING =
  '<script defer src="https://insight.nonprofitbuilder.org/script.js" data-website-id="cdc643ea-2656-4866-b9cb-c5a7227ae897"></script>' +
  '<script src="https://analytics.ahrefs.com/analytics.js" data-key="r990SmFqolPWU7kpMeGYVA" async></script>';

function withTracking(res) {
  const type = res.headers.get("Content-Type") || "";
  if (!type.includes("text/html")) return res;
  return new HTMLRewriter()
    .on("head", { element(el) { el.append(TRACKING, { html: true }); } })
    .transform(res);
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.hostname === "www.thepowerofdocumentation.org") {
      url.hostname = "thepowerofdocumentation.org";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname.startsWith("/api/checkup")) return handleCheckup(req, env, ctx);
    // The site is one page now: old addresses go to their section.
    const moved = { "/power-tools": "/#tools", "/power-tools/": "/#tools", "/contact": "/#contact", "/contact/": "/#contact" };
    if (moved[url.pathname]) return Response.redirect(url.origin + moved[url.pathname], 301);
    const res = withTracking(await env.ASSETS.fetch(req));
    if (res.status !== 404) return res;
    const out = new Response(res.body, res);
    out.headers.set("Cache-Control", "no-store");
    return out;
  }
};
