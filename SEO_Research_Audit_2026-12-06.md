# Number-theory SEO & AI-search enhancement — preproduction audit

Checkpoint: 2026-12-06  
Status: **STAGED FOR REVIEW ONLY — NOT PUBLISHED TO THE LIVE DOMAIN**  
Branch: `seo-number-theory-2026-12-06`  
Source of truth: `Ccariad/Zephyr-Site` (main remains production).

## Objective

Make Zephyre Weatherford's actual original mathematics (six-divisor pairs, abc triples, exceptional role of 243, prime powers, the square Nagell–Ljunggren equation) easier to discover and understand on Google, Google Scholar, Bing/Copilot, and AI-assisted search, without making inaccurate claims, altering design assets, or implying any connection to a purported Riemann-hypothesis proof.

## Evidence and starting point

- Existing live research PDF at `/six-divisor-pairs-abc-triples-2026.pdf` was previously verified as eight pages, 390,704 bytes, SHA-256 `b855ca4a1919f3ab7b5c264fb976f25a972dbd67254bfeb0a17134256e429bee`.
- The website has five original HTML pages, valid canonicals, `index,follow` metadata, existing `ScholarlyArticle` JSON-LD and `citation_pdf_url` tag, Google verification meta on homepage, and permissive `robots.txt`.
- Original publication date November 11, 2026; current PDF is revised December 2026. Keep date history accurate.
- User's approved branding, colors, navigation, celestial art, and unrelated research pages must not be modified.

## Changes staged in branch

1. Research page: improved title, description, H1, introduction, and social title; replaced older HTML abstract with an accurate rendering of the currently published PDF's abstract (including limitations); updated scholarly article structured metadata (keywords, publication/revision dates, PDF link, access status); added a plain-HTML explanation with distinct subheadings and links to two substantive supporting articles.
2. Home page: targeted text revisions to search snippet and existing mathematics card only; preserved page layout, navigation, and artwork.
3. Added `six-divisor-numbers-prime-powers.html`: educational treatment of the divisor function, prime-power forms, numerical examples, the 242–245 run, and the exact scope of the theorem; includes a carefully qualified Riemann-hypothesis news reference.
4. Added `abc-triples-and-the-number-243.html`: worked radical calculations, two-sided triples, precise theorem conditions and explicit limitation that this does not prove the abc conjecture.
5. Sitemap: includes the two additional articles. Existing page URLs unchanged.

## Validation

- Preview deployment via Git-connected Vercel project is READY. It is *not* the main production deployment.
- Every HTML page has one H1. All staged JSON-LD blocks parse as valid JSON. Both new pages have distinct canonical URLs and meta descriptions.
- All links to new pages are internal and listed in the staged sitemap.
- The site-wide PDF URL remains unchanged.
- No changed design assets, CSS files, `robots.txt`, financial astronomy, Edge Experiment, or Astrolabe pages.
- This validation is not the same as a Google Search Console live inspection or a graphical tablet render.

## Editorial cautions

- The paper's actual claim is conditional: if n-1 and n both have exactly six divisors, (1,n-1,n) is an abc triple iff n=243. Do not paraphrase it as a universal characterization of six-divisor numbers or abc triples.
- Do not imply the paper proves abc conjecture, resolves Riemann hypothesis, or has been journal peer-reviewed.
- In November 2026 an AI-assisted Riemann-hypothesis proof was announced. Contemporaneous reporting (Nature, 20 November updated 23 November) described further mathematical scrutiny. Do not assert general acceptance or resolution.
- Google explicitly discourages artificial AI-optimization hacks, including unnecessary `llms.txt`, keyword stuffing, and thin text-only pages. Original explanations, citation accuracy, and crawlability are the priorities.

## Approval gate and after-deployment tests

**Do not merge this branch or deploy it to production without user approval.**

After approval:
1. Merge the staged branch to `main` and confirm Vercel production deployment `READY` for `zephyre-weatherford-site`.
2. Compare old unchanged pages/assets with baseline hashes. Validate all seven HTML pages (five existing + two new), full PDF download, sitemap, robots, PDF canvas reader, navigation, and 200 responses.
3. Confirm no redirects or indexing-sensitive changes to established URLs.
4. In Google Search Console, inspect `/mathematical-research.html`, both new articles and the PDF, resubmit `sitemap.xml` if needed, review Page Indexing and Performance data. Connect Search Console if authenticated access is not available.
5. In Bing Webmaster Tools, verify property and sitemap, and inspect AI Performance citations where available.
6. Track search queries and citation evidence over weeks, not overnight, without promising rankings.

## Sources

- Google generative AI guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Scholar webmaster inclusion guidelines: https://scholar.google.com/intl/en-us/scholar/inclusion.html
- Google Search Console URL inspection: https://support.google.com/webmasters/answer/9012289/
- Bing Webmaster AI Performance: https://www.bing.com/webmasters/help/?topicid=9f8e7d6c
- Nature, 20 November updated 23 November: https://www.nature.com/articles/d41586-026-03812-7

## Known limitations

- Current independent Google rankings, Search Console indexing statuses, and actual AI answer citations are **not verified**. These require owner-authorized access to the respective dashboards and subsequent monitoring.
- The original PDF is preserved; no changes to mathematical proofs were made.
- The extra Vercel testing project remains connected to the same repo and can create duplicate previews; do not delete without separate approval.
