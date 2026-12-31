# Yandile Ngubane — Professional portfolio

A lightweight, recruiter-first professional website covering data engineering, governance, analytics, software development and selected technical work.

**Website:** https://natidaschoolboy.github.io/yandilengubane/

## Architecture

- Static HTML, CSS and JavaScript; no build step or backend needed.
- Responsive site with locally hosted fonts, original portrait and project evidence.
- Accessible project navigation, category filtering, CV download and media resources.
- Search metadata, structured data, canonical URLs, XML sitemap and a project-specific 404 page.
- No advertising, analytics trackers or external JavaScript in production.

## Develop and preview

Serve the repository at the /yandilengubane/ path, matching its GitHub Pages URL. For a simple local preview, open index.html or serve the files locally.

## Quality assurance

The browser quality script exercises desktop, tablet, mobile and small-mobile layouts, checks local resource loads and horizontal overflow, tests navigation, category filters, CV download, biography copy and 404 recovery, and runs axe-core accessibility rules on the primary form factors. It stores screenshots and a JSON report for review.

To run it locally with Node.js 22:

    npm install --no-save --ignore-scripts playwright@1.62.1 axe-core@4.10.3
    npx playwright install chromium
    node qa/browser-qa.cjs

The GitHub Actions QA workflow is separate from Pages deployment.

## Publishing

The portfolio is designed for GitHub Pages. Before merging a redesign, check browser screenshots and test results, review professional descriptions and article drafts, confirm the public base URL, then verify the deployed website. Submit its sitemap to Google Search Console after confirming ownership using the existing verification file.

Search metadata supports discoverability but does not guarantee search rankings or AI citations.

Locally bundled fonts are distributed with their SIL Open Font Licences.
