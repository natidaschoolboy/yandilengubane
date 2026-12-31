# Yandile Ngubane — Portfolio refresh (2027)
Static GitHub Pages site modernised from the original portfolio, current repository and November 2026 professional CV. The existing public-profile editorial policy is retained: lead with data engineering and governance, keep the founder initiative secondary, and omit the excluded employer and related role from all public pages. The degree remains expected May 2027.

## Preview
Open `index.html` or run `python3 -m http.server 8000` from this folder. Visit http://localhost:8000.

## Deploy on the existing repository
1. Back up current repository and confirm its live branch / Pages source folder and any changes since 5 November 2026.
2. Create a preview branch, then replace the published site's HTML, CSS, JS, and assets with this package's **contents**, not its enclosing folder. Preserve unrelated repository configuration and compare changes before merging. The site needs no dependencies, backend, or build step.
3. The replacement does not use an obsolete database screenshot. The prior asset can be removed from the published tree; review historical commits as appropriate.
4. Verify the GitHub Pages address and all links before making the preview branch live. This build targets `https://natidaschoolboy.github.io/yandilengubane/`. If the custom domain `www.yandilengubane.com` is genuinely configured, update every canonical URL, Open Graph image and page URL, structured data URL, sitemap and robots sitemap reference consistently before deployment.
5. Review the bio, career dates/current status, CV and two new perspective articles. These are editorial drafts written for your approval, not claims of existing publications.
6. After merging, verify the live URL, mobile layout, and Search Console ownership. The original Google verification HTML remains untouched. Submit the sitemap using the real verified URL. GitHub Pages project sites may need robots directives at the host root rather than under the project folder.
7. Request indexing from Search Console if desired. Metadata and structured data support discovery but do not guarantee rankings or AI citations.

## Modules
- Homepage: recruiter-first professional identity, skills, experience, filtered work and founder feature.
- Work: original public project imagery and notes, including appropriately credited SignSpeak AI research.
- Resume: updated public CV with printable layout.
- Media: short biography, portrait download, topics, media contact and copy action.
- Insights: two original editorial draft articles for approval.
- Fonts are bundled locally under their SIL Open Font Licences.

Public personal phone and student email were omitted in favour of professional email/LinkedIn. No analytics or tracking scripts are installed.
