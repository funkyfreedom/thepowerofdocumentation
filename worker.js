// Serves the static site in public/ and sends www to the bare domain.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === "www.thepowerofdocumentation.org") {
      url.hostname = "thepowerofdocumentation.org";
      return Response.redirect(url.toString(), 301);
    }
    const res = await env.ASSETS.fetch(req);
    if (res.status !== 404) return res;
    const out = new Response(res.body, res);
    out.headers.set("Cache-Control", "no-store");
    return out;
  }
};
