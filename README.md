# Zephyre Weatherford — Personal Website

**Production:** https://www.zephyreweatherford.com/  
**Hosting:** Vercel  
**Source-of-truth repository:** `Ccariad/Zephyr-Site` (private)

This repository is being populated from the exact public production files, not the older unreleased About-page redesign. Once it is connected to Vercel and the production cutover is verified, edits here will deploy through Vercel.

## Change something yourself
1. Open the file you want to edit in GitHub, click the pencil icon, make your changes, and select **Commit changes**.
2. For a PDF or image, choose **Add file → Upload files**, drop in a replacement **with the same filename**, and commit.
3. Once connected, Vercel builds the updated site automatically from the `main` branch; review the Deployment in Vercel and the public site.

The manuscript filename is `six-divisor-pairs-abc-triples-2026.pdf`. The Research page references that filename and the PDF displays in an eight-page reader. Keeping the filename unchanged preserves the URL.

**Protected:** keep all existing URLs, `robots.txt`, `sitemap.xml`, meta tags, approved artwork, colors, and page text unless explicitly changing them. The separate About-page redesign is **not live** and is not included in this production snapshot.

## Site files
Five public HTML pages: `index.html`, `financial-astrology.html`, `mathematical-research.html`, `the-edge-experiment.html`, `astrolabe-243.html`. Styles are embedded in pages and `project-pages.css`; navigation also uses `project-menu.js`. Static art, video, and the PDF sit alongside them.

## Bootstrap status
This repository begins with an import workflow that copies live production files and checks exact SHA-1 against the deployed Vercel source manifest. The Vercel Git connection and domain cutover must be verified separately. Do **not** connect a stale archive or unreleased v2.5 preview to production.

## Verified Git-to-Vercel deployment
A documentation-only commit is used to verify that edits in this repository trigger a fresh build in the connected Vercel project, with no changes to the public website content. The original domain remains on the older Vercel project until final cutover is verified.
