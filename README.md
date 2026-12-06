# Zephyre Weatherford — Personal Website

**Production:** https://www.zephyreweatherford.com/  
**Hosting:** Vercel  
**Source-of-truth repository:** `Ccariad/Zephyr-Site` (private)

This repository contains the verified live website source, not the older unreleased About-page redesign. Both the original production project (`zephyre-weatherford-site`) and the separate testing project (`zephyre-weatherford-github`) are connected to this repository. The original production project retains www.zephyreweatherford.com and zephyreweatherford.com.

## Change something yourself
1. Open the file you want to edit in GitHub, click the pencil icon, make your changes, and select **Commit changes**.
2. For a PDF or image, choose **Add file → Upload files**, drop in a replacement **with the same filename**, and commit.
3. Vercel builds the updated website automatically from the `main` branch; review the deployment in the **original production project** (`zephyre-weatherford-site`) and verify the public domain.

The manuscript filename is `six-divisor-pairs-abc-triples-2026.pdf`. The Research page references that filename and the PDF displays in an eight-page reader. Keeping the filename unchanged preserves the URL.

**Protected:** keep all existing URLs, `robots.txt`, `sitemap.xml`, meta tags, approved artwork, colors, and page text unless explicitly changing them. The separate About-page redesign is **not live** and is not included in this production snapshot.

## Site files
Five public HTML pages: `index.html`, `financial-astrology.html`, `mathematical-research.html`, `the-edge-experiment.html`, `astrolabe-243.html`. Styles are embedded in pages and `project-pages.css`; navigation also uses `project-menu.js`. Static art, video, and the PDF sit alongside them.

## Source and deployment status
The website source was imported from verified live production files. `PRODUCTION_SOURCE_MANIFEST.json` records the imported file hashes. The separate v2.5 About-page redesign is review-only and must not be published accidentally.

**Production project:** `zephyre-weatherford-site` — www.zephyreweatherford.com

**Connected GitHub repository:** `Ccariad/Zephyr-Site`, production branch `main`.

**Testing project:** `zephyre-weatherford-github` — separate Vercel project with the same source. Do not change live domain assignments to that project.

**Maintenance:** To edit a page, use GitHub’s pencil icon; for PDFs or images upload a file with the exact existing filename. GitHub commits trigger deployments; always check the actual production URL afterward. Preserve research metadata, sitemap, canonical URLs, DOI, ORCID, all approved design and unrelated content.
