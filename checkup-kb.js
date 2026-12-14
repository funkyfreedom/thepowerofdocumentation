// What the library check-up knows. The ten rules are the same ten as on
// /imagine-your-digital-library/ten-rules/. The system notes say how each rule
// is met when a library keeps the system it already has.

export const RULES = [
  ["One item, one page", "Every document, photograph, recording or case has its own page at an address that never changes. That page is what people cite, share and find in search. A list of bare files hides titles and dates and can't be cited."],
  ["The text on the page, the original attached", "Show the summary and, where you can, the full text on the page, so people and search engines can read it. Attach the original PDF, scan or recording for download, and keep the original unchanged."],
  ["One record per work", "Language versions, annexes, corrections and translations stay together on one record as related files, never as separate rows."],
  ["Describe everything the same way", "Choose a short set of fields, make a few of them required (title, date, type, creator, language) and fill them for every item. No \"uncategorised\" bin; every item has a date, even \"about 1985\"."],
  ["Keep the ways to browse separate", "Type, theme, place, date, language and the body concerned are each a separate list with a few agreed terms. Never use the file format as a type, or \"Featured\" as a category. Use an existing standard where there is one. Together they give faceted browsing: every list works as a filter, filters combine with each other and with a word search across the full text, and every option shows how many items match."],
  ["Show what is there", "Counts on every list and a total for the whole collection. \"882 decisions\" tells a visitor more than any slogan."],
  ["Every address lasts", "Every page has its own address, including page 2 of a list and a filtered view, so it can be bookmarked, shared and cited. Keep the collection in one place. When anything moves, redirect the old address for good."],
  ["Publish nothing that can hurt someone", "Before anything goes online, ask who could be harmed: victims, witnesses, children, people who spoke in confidence. Hide names and faces where you must, and have a simple way to take something down when asked."],
  ["Open to people and to machines", "Publish a clear reuse policy, a sitemap and an llms.txt. No bot wall in front of public documents, and no banner covering the first screen."],
  ["Easy to read, easy to keep", "Plain pages that work on a phone and meet accessibility rules: alt text, transcripts, captions. Pages light enough to load on a slow phone connection. A setup one person can look after. When the collection stops growing, say so, with the dates it covers."]
];

export const TEMPLATES = [
  ["court", "Court or tribunal"], ["university-institute", "University centre or institute"],
  ["multimedia", "Multimedia and oral history library"], ["human-rights-commission", "National human rights commission"],
  ["treaty-body", "Treaty body or committee"], ["ngo-documentation-centre", "NGO documentation centre"],
  ["photo-archive", "Photo archive"], ["records-archive", "Police and state records archive"],
  ["case-law-hub", "Thematic case law hub"], ["network-library", "Network guidance library"],
  ["register", "Register of cases"], ["reading-room", "Specialist reading room"]
];

// WordPress plugins were checked on wordpress.org on 14 December 2026: all
// updated in 2026 and tested with a current WordPress. Drupal modules are
// long-standing ones; the report asks the reader to check their version.
export const SYSTEMS = {
  wordpress: {
    name: "WordPress",
    notes: [
      "Documents belong in their own content type (a custom post type such as Document, Report or Decision), never as Posts mixed with news, and never as bare files in the Media Library.",
      "Each way to browse is its own custom taxonomy (Type, Theme, Country, Year, Language). Many sites start with one Categories list holding all of these at once. Splitting it is often the biggest gain.",
      "Fields such as date of the document, author body, language and document number are custom fields on the content type, filled for every item.",
      "The permalink setting decides the addresses. Changing it later needs redirects for every old address.",
      "WordPress has had a built-in sitemap at /wp-sitemap.xml since version 5.5."
    ],
    tools: [
      ["Advanced Custom Fields (ACF)", "free", "content types, taxonomies and fields without code"],
      ["Pods", "free", "content types, taxonomies and fields without code; an alternative to ACF"],
      ["Filter Everything", "free, paid extras", "filters that combine, with counts on each option"],
      ["Search & Filter", "free, paid version", "a search form with taxonomy filters"],
      ["Relevanssi", "free, paid version", "a better site search over titles, text and custom fields; searching inside PDF files is a paid feature"],
      ["PDF Embedder", "free", "shows a PDF inside the document's page"],
      ["Redirection", "free", "keeps old addresses working when pages move"],
      ["WP Super Cache", "free", "serves saved copies of pages so they load faster"]
    ]
  },
  drupal: {
    name: "Drupal",
    notes: [
      "Content types, fields, taxonomy vocabularies and Views are built in. Most fixes are configuration, with no new module.",
      "Each way to browse is its own vocabulary. Lists with filters and counts are a View with exposed filters, or the Facets module on top of Search API.",
      "Ask the reader to check that any module named supports their Drupal version."
    ],
    tools: [
      ["Search API", "free", "a proper search index over fields and full text"],
      ["Facets", "free", "filters with counts on top of Search API"],
      ["Pathauto", "free", "clean, predictable addresses for every item"],
      ["Redirect", "free", "keeps old addresses working when pages move"]
    ]
  },
  omeka: {
    name: "Omeka",
    notes: [
      "Items, item types, collections and Dublin Core fields are built in, so rules 1 and 4 are mostly a matter of filling the fields the same way for every item.",
      "Fixes are usually: fewer and clearer item types, consistent dates and subjects, and a theme that shows counts and browse lists."
    ],
    tools: []
  },
  dspace: {
    name: "DSpace",
    notes: [
      "Communities, collections, a metadata registry and browse indexes are built in, with one page per item and lasting handles.",
      "Fixes are usually: a simpler community tree, controlled subject and type values, and browse and discovery filters set up for the fields readers use."
    ],
    tools: []
  },
  uwazi: {
    name: "Uwazi",
    notes: [
      "Templates, properties, thesauri and relationship types are built in, with one page per entity and filters with counts in the library view.",
      "Fixes are usually: fewer templates, thesauri kept separate by kind (type, theme, country), required properties filled, and a home page that leads into the collection."
    ],
    tools: []
  },
  other: {
    name: "another system, or one we could not identify",
    notes: [
      "Give advice in general terms: a content type for documents, separate browse lists, fields filled the same way, lasting addresses.",
      "Say plainly that we could not identify the system, and name no plugin or module."
    ],
    tools: []
  }
};
