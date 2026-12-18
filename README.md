# The Power of Documentation

The website at [thepowerofdocumentation.org](https://thepowerofdocumentation.org): an initiative by Daniel D'Esposito.

It makes one argument. With AI tools, anyone can now build search, libraries and charts on top of a document collection very quickly. What can't be made up is the raw documentation: the full texts, the PDFs, the dates and case numbers. Institutions that publish their records openly and completely make all of this possible. The site thanks HURIDOCS for Uwazi, the open-source software behind two of the collections used.

It's the home page for eight sites built that way. All eight are free to read, quote and link to; none is offered for wholesale copying. Their source documents belong to the institutions that published them.

| Site | Code | Sources |
|---|---|---|
| [African Standards](https://africanstandards.org) | private | [achpr-sources](https://github.com/funkyfreedom/achpr-sources) |
| [Africamericas](https://africamericas.org) | private | [interamerican-sources](https://github.com/funkyfreedom/interamerican-sources) |
| [Security Council Record](https://securitycouncilrecord.org) | private | [unsc-sources](https://github.com/funkyfreedom/unsc-sources) |
| [Anti-Slavery Case Law](https://antislaverycaselaw.org) | | |
| [Strasbourg Record](https://strasbourgrecord.org) (preview) | | |
| [World Trade Record](https://worldtraderecord.org) (preview) | | |
| [Asia Climate Atlas](https://asiaclimateatlas.org) (with Nonprofit Builder) | | |
| [COP Record](https://coprecord.org) (with Nonprofit Builder) | | |
| [Evidence Desk](https://evidencedesk.org) (prototype for testing) | [evidencedesk](https://github.com/funkyfreedom/evidencedesk) | |

The site is one page. The 37 power tools are a section of the home page (`#tools`), with screenshots in `public/img/tools/`. They sit in one grid with two filters at the top, who you are (`data-for` on each tool) and what for (`data-use`); `?for=lawyers&use=claims` opens the page filtered, and the old `#picture`, `#text`, `#claims`, `#case` and `#links` links still work. The filter script is in `public/site.js`. The old `/power-tools/` and `/contact/` addresses are redirected by `worker.js`.

`public/how-we-made-it/` is a method page that is live but unlisted for now: it has `noindex`, and it is not in the menu or the sitemap. To release it, remove the `noindex` line, add it to `sitemap.xml` and link it.

`public/open-your-documents/` is the open documents checklist for institutions: a sample open documents policy, robots.txt, sitemap and llms.txt. The open data scorecard links to it from a box under its introduction.

`public/open-documents-policy/` is our own open documents policy (CC0, machines welcome). `robots.txt` carries matching content signals, and `LICENSE.md` says the same for the repository.

`public/imagine-your-digital-library/check-up/` is the library check-up, the second door on the digital library page ("Review and improve what you have"). Add `?debug=1` to a report address to see what that check-up cost. A visitor gives the address of an existing library (WordPress or another system); `checkup.js` reads up to six pages with Firecrawl, plus the sitemap, robots.txt and WordPress's public content API, and has Claude look at the library through the ten rules and write up what already works, the quick wins, the biggest potential and what can wait, all within the system the library keeps. The report gives no marks. `checkup-kb.js` holds the rules, the notes per system and the tools it may name. It needs two secrets on the Worker, `FIRECRAWL_API_KEY` and `ANTHROPIC_API_KEY`. A third, `TURNSTILE_SECRET`, switches on the bot check (Cloudflare Turnstile widget "Library check-up"). Limits are in `wrangler.jsonc` (check-ups per day, per visitor, and an off switch); reports are kept 90 days in the `pod-checkup` KV namespace.

`public/site.js` runs the phone menu and the sticky call to action.

## How it's built

Static HTML in `public/`, no build step. `worker.js` serves it and sends www to the bare domain. Every push to `main` is deployed by Cloudflare (Workers Builds runs `npx wrangler deploy`). The contact form posts to Web3Forms.

The text is public domain ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Made by Daniel D'Esposito, with Claude.


## Analytics

`worker.js` adds Umami (insight.nonprofitbuilder.org, website `cdc643ea-2656-4866-b9cb-c5a7227ae897`) and Ahrefs Web Analytics (key `r990SmFqolPWU7kpMeGYVA`) to every HTML page as it is served.
