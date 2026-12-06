# Personal Website — GitHub Migration Checkpoint

Date: 2026-12-05 (Pacific)  
Owner: Zephyre Weatherford  
Status: **SOURCE MIGRATED AND GIT DEPLOYMENTS VERIFIED; LIVE DOMAIN CONNECTION PENDING**

## Verified source-of-truth

- GitHub: `Ccariad/Zephyr-Site` (private; owner/admin account `Ccariad`).
- Website source: 17 exact live resources copied from `https://www.zephyreweatherford.com`, including the current eight-page PDF as an ordinary GitHub file.
- Reproducible hashes: `PRODUCTION_SOURCE_MANIFEST.json`.
- Import validation: GitHub Action `Import verified live website (one-time)`, successful 2026-12-05.
- Stored PDF: `six-divisor-pairs-abc-triples-2026.pdf`. The Research page links to it; upload a replacement with **exactly the same filename**.
- Five pages and key assets, `robots.txt`, `sitemap.xml`, and the PDF were compared with live production, and the tested bytes matched.

## Live and staging Vercel projects

**CURRENT PUBLIC PRODUCTION** (unchanged):
- Project `zephyre-weatherford-site` (`prj_f5TPmOIIgA5GyaPrOh5ZGzsE7qiw`).
- Domain `www.zephyreweatherford.com` and apex `zephyreweatherford.com` remain attached here.
- Last verified deployed source `dpl_4e7BfsMdzWLsqpfhwLcMqRUcvhAZ`.
- Git connection **not yet configured**.

**GIT-CONNECTED STAGING**:
- Project `zephyre-weatherford-github` (`prj_h4JFsCV5qC0AUK2MhCiAJLkE8FP3`).
- Repository `Ccariad/Zephyr-Site`, branch `main`.
- Public test URL: https://zephyre-weatherford-github-crypto-cariad.vercel.app/
- A documentation-only GitHub commit `d29f207f0dd5aa106e4686ce63aa8b8b4ade59b0` triggered Vercel deployment `dpl_2wuPXnQnMV3MXyvSWQkEontzYcFs`, verified READY.
- Page contents, sitemap, robots, PDF and video compared byte-for-byte with production.
- New staging project was allowed a public URL to support review of already-public pages.

## Remaining single user interface step — safest option

On **the existing production Vercel project**:
1. Open https://vercel.com/crypto-cariad/zephyre-weatherford-site/settings/git
2. Under **Connected Git Repository**, select **Connect**.
3. Select GitHub repository `Ccariad/Zephyr-Site`, branch `main`, and finish connection.
4. Verify that Vercel deploys the `main` commit to the existing production project and preserves the two custom domain aliases.
5. Compare page URLs, current PDF, sitemap, `robots.txt`, and styles again before announcing completed migration.

**Why this route:** The available Vercel connection tools can create a new Git-linked project, but cannot attach Git to the older unlinked project. Attempting to add the existing domain to the staging project returned `409 domain_already_in_use`. Do **not** delete or transfer the domain as a workaround; Vercel documents potential downtime when moving domains between projects. Connecting Git directly to the original project avoids a domain move and preserves SEO and deployment history.

When the original project is Git-connected and verified, the temporary staging project may be decommissioned with the owner's explicit approval. Leave it alone until then.

## User-managed changes

- Text/HTML: GitHub → file → pencil Edit → Commit changes.
- Images and PDF: GitHub → Add file → Upload files, retaining the original exact filename, and Commit changes.
- The GitHub `main` branch triggers Vercel auto-deployment **only for projects connected to this repository**. Currently it updates the staging project, not the official domain.
- The original v2.5 redesign with a separate About page remains **review-only and is not part of this production source**.

## Current safety rule

Do not claim the main domain is Git-backed until a deployment triggered by this repository is verified on `www.zephyreweatherford.com`. No production domain was reassigned during this migration.
