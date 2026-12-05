# The Power of Documentation

The website at [thepowerofdocumentation.org](https://thepowerofdocumentation.org): an initiative by Daniel D'Esposito.

It makes one argument. With AI tools, anyone can now build search, libraries and charts on top of a document collection very quickly. What can't be made up is the raw documentation: the full texts, the PDFs, the dates and case numbers. Institutions that publish their records openly and completely make all of this possible. The site thanks HURIDOCS for Uwazi, the open-source software behind two of the collections used.

It's the home page for four sites built that way (the first three are public domain):

| Site | Code | Sources |
|---|---|---|
| [African Standards](https://africanstandards.org) | [africanstandards](https://github.com/funkyfreedom/africanstandards) | [achpr-sources](https://github.com/funkyfreedom/achpr-sources) |
| [Africamericas](https://africamericas.org) | [africamericas](https://github.com/funkyfreedom/africamericas) | [interamerican-sources](https://github.com/funkyfreedom/interamerican-sources) |
| [Security Council Record](https://securitycouncilrecord.org) | [unsc](https://github.com/funkyfreedom/unsc) | [unsc-sources](https://github.com/funkyfreedom/unsc-sources) |
| [Anti-Slavery Law Library](https://antislaverycaselaw.org) | | |

The site is one page. The 24 power tools are a section of the home page (`#tools`), with screenshots in `public/img/tools/`. The old `/power-tools/` and `/contact/` addresses are redirected by `worker.js`.

`public/how-we-made-it/` is a method page that is live but unlisted for now: it has `noindex`, and it is not in the menu or the sitemap. To release it, remove the `noindex` line, add it to `sitemap.xml` and link it.

`public/site.js` runs the phone menu and the sticky call to action.

## How it's built

Static HTML in `public/`, no build step. `worker.js` serves it and sends www to the bare domain. Every push to `main` is deployed by Cloudflare (Workers Builds runs `npx wrangler deploy`). The contact form posts to Web3Forms.

The text is public domain ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Made by Daniel D'Esposito, with Claude.
