# The Power of Documentation

The website at [thepowerofdocumentation.org](https://thepowerofdocumentation.org): an initiative by Daniel D'Esposito.

It makes one argument. With AI tools, anyone can now build search, libraries and charts on top of a document collection very quickly. What can't be made up is the raw documentation: the full texts, the PDFs, the dates and case numbers. Institutions that publish their records openly and completely make all of this possible. The site thanks HURIDOCS for Uwazi, the open-source software behind two of the collections used.

It's the home page for six sites built that way. All six are free to read, quote and link to; none is offered for wholesale copying. Their source documents belong to the institutions that published them.

| Site | Code | Sources |
|---|---|---|
| [African Standards](https://africanstandards.org) | [africanstandards](https://github.com/funkyfreedom/africanstandards) | [achpr-sources](https://github.com/funkyfreedom/achpr-sources) |
| [Africamericas](https://africamericas.org) | [africamericas](https://github.com/funkyfreedom/africamericas) | [interamerican-sources](https://github.com/funkyfreedom/interamerican-sources) |
| [Security Council Record](https://securitycouncilrecord.org) | private | [unsc-sources](https://github.com/funkyfreedom/unsc-sources) |
| [Anti-Slavery Case Law](https://antislaverycaselaw.org) | | |
| [Strasbourg Record](https://strasbourgrecord.org) (preview) | | |
| [World Trade Record](https://worldtraderecord.org) (preview) | | |

The site is one page. The 36 power tools are a section of the home page (`#tools`), with screenshots in `public/img/tools/`. The old `/power-tools/` and `/contact/` addresses are redirected by `worker.js`.

`public/how-we-made-it/` is a method page that is live but unlisted for now: it has `noindex`, and it is not in the menu or the sitemap. To release it, remove the `noindex` line, add it to `sitemap.xml` and link it.

`public/open-your-documents/` is the open documents checklist for institutions: a sample open documents policy, robots.txt, sitemap and llms.txt. The open data scorecard links to it from a box under its introduction.

`public/open-documents-policy/` is our own open documents policy (CC0, machines welcome). `robots.txt` carries matching content signals, and `LICENSE.md` says the same for the repository.

`public/site.js` runs the phone menu and the sticky call to action.

## How it's built

Static HTML in `public/`, no build step. `worker.js` serves it and sends www to the bare domain. Every push to `main` is deployed by Cloudflare (Workers Builds runs `npx wrangler deploy`). The contact form posts to Web3Forms.

The text is public domain ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Made by Daniel D'Esposito, with Claude.


## Analytics

`worker.js` adds Umami (insight.nonprofitbuilder.org, website `cdc643ea-2656-4866-b9cb-c5a7227ae897`) and Ahrefs Web Analytics (key `r990SmFqolPWU7kpMeGYVA`) to every HTML page as it is served.
