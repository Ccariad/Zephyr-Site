#!/usr/bin/env python3
"""One-time import of the exact production site, with source SHA-1 validation.

Do not re-run as a routine deployment step: this overwrites local website files.
The GitHub workflow calls this only during initial repository bootstrap.
"""
from __future__ import annotations

import hashlib
import json
import pathlib
import urllib.request

ORIGIN = "https://www.zephyreweatherford.com"
EXPECTED_SHA1 = {
    "astrolabe-243-feature-ivory.webp": "32a40746f15de1a97603af0e329d4d2ba5d07784",
    "astrolabe-243-feature.webp": "1abf2b5624c8e83e4de38483a5d1d4060d01a6d4",
    "astrolabe-243.html": "8257994cd406539f62bc4c7fccdcf4d99c64f0fc",
    "celestial-pendulum-observatory.webp": "7da56124c705964e9b6a7d83286b80ef9c9fc881",
    "edge-orbital-brain.mp4": "b8f69251609f0f157609c7af364d6851dfebe0a9",
    "edge-orbital-brain.webp": "84d77d4eac83724743705774f8f87ac6b048e66d",
    "financial-astrology.html": "780d25bc9836624a6ac997cb57acace9aa124452",
    "financial-astronomy-reference-ivory.jpg": "accd88113e1df2942b8e5e846807243f22e6cfd9",
    "index.html": "b01dbfa8ea4b05f43fc96b3e6624949f9b455ce5",
    "mathematical-research.html": "962682831f7b83e2900f8c60a228d32c0fc65704",
    "project-menu.js": "44254e334860b621976cb12c63d22a83a807876c",
    "project-pages.css": "789087f042029deff717af1f5eca2ab24c38cf10",
    "robots.txt": "70a899e19e0ac4317b32226ce9c0d422cbde38c6",
    "sitemap.xml": "6ca939fc6b08d9f8d3ed595157921137324032fd",
    "the-edge-experiment.html": "2dd7f0375b48375dacfd19fb6dfde99ba62b8178",
    "zephyre-weatherford-social-card.png": "ed169d60cc4d9ad1115d795d80a76910a6afbde6",
    "six-divisor-pairs-abc-triples-2026.pdf": "7f58961593600f6f82637a592e9ac4e5d21730d6",
}
ROOT = pathlib.Path(__file__).resolve().parent.parent
EXTRA = {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "redirects": [{"source": "/index.html", "destination": "/", "statusCode": 301}],
    "headers": [{
        "source": "/six-divisor-pairs-abc-triples-2026.pdf",
        "headers": [
            {"key": "Content-Type", "value": "application/pdf"},
            {"key": "Content-Disposition", "value": 'inline; filename="Weatherford-Current-Manuscript.pdf"'},
        ],
    }],
}


def main() -> None:
    checked = {}
    staged = {}
    for filename, expected in EXPECTED_SHA1.items():
        request = urllib.request.Request(
            ORIGIN + "/" + filename,
            headers={"User-Agent": "ZephyreWebsiteSourceMigration/1.0", "Cache-Control": "no-cache"},
        )
        with urllib.request.urlopen(request, timeout=60) as response:
            if response.status != 200:
                raise RuntimeError(f"{filename}: HTTP {response.status}")
            data = response.read()
        actual = hashlib.sha1(data).hexdigest()
        if actual != expected:
            raise RuntimeError(f"{filename}: SHA-1 differs: got {actual}, expected {expected}")
        staged[filename] = data
        checked[filename] = {
            "bytes": len(data),
            "sha1": actual,
            "sha256": hashlib.sha256(data).hexdigest(),
            "origin": ORIGIN + "/" + filename,
        }
        print(f"VERIFIED {filename}: {len(data)} bytes, SHA-1 {actual}")

    # Only write after every file passes. This prevents mixed-version snapshots.
    for filename, data in staged.items():
        (ROOT / filename).write_bytes(data)
    (ROOT / "vercel.json").write_text(json.dumps(EXTRA, indent=2) + "\n", encoding="utf-8")
    (ROOT / "PRODUCTION_SOURCE_MANIFEST.json").write_text(
        json.dumps(
            {"checkpoint": "2026-12-05", "source_deployment": "dpl_4e7BfsMdzWLsqpfhwLcMqRUcvhAZ", "files": checked},
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )
    assert len(staged) == 17
    print("SUCCESS: imported and verified 17 production resources, with local PDF asset.")


if __name__ == "__main__":
    main()
