# SEO handover

## Included in this build

The 25 requested pages have full static HTML, readable headings, service information, internal links and contact routes. JavaScript is used for the menu, quote-message preparation and gallery filters; core page content is available in the HTML.

Each main and utility content page has a unique title and description, a self-referencing canonical URL on https://rspainting.uk, social metadata and machine-readable JSON-LD. Images use local WebP variants, explicit dimensions and lazy loading below the hero. Fonts are local system fonts, avoiding third-party font requests.

Service pages explain different scopes: whole-house coordination, residential occupancy, commercial requirements, office access, wall/ceiling preparation and exterior weather constraints. Location pages contain different enquiry-planning guidance and selected related services. They describe coverage, not branch offices or invented completed jobs.

The sitemap contains 23 indexable main URLs. Gallery and customer reviews remain accessible to visitors with `noindex,follow` while original project evidence is pending. Privacy and 404 pages also use `noindex`.

Structured data uses Organization, WebSite, WebPage, BreadcrumbList and Service. No street address was supplied, so no address, map coordinates, office branches or Google LocalBusiness rich-result eligibility is fabricated. There are no invented ratings or FAQ rich-result promises.

## Owner actions after launch

1. Verify the final domain in Google Search Console and submit https://rspainting.uk/sitemap.xml.
2. Inspect the homepage and a service page once Google can access the deployed site. Monitor indexing and search queries; improve pages using actual customer questions.
3. Add the business's genuine project photos with permission and captions explaining the actual work and service area. Keep AI inspiration distinct from job evidence.
4. Publish real reviews only with permission. Do not add self-serving star-rating schema or fabricated testimonials.
5. Confirm actual services and any further business information with the owner. The supplied business email is now included: Rashidshaheen.iop@gmail.com. If there is a genuine business profile or public address, use consistent information.
6. Once substantial genuine content exists on gallery and reviews, change their `noindex=True` settings in `tools/build.py`, rebuild and resubmit the updated sitemap. Do not merely remove the tag from an empty review page.

## Practical limits

This package has not been published to rspainting.uk. It has no live Search Console verification, map listing connection, backlinks or production performance measurements. Local technical checks are not equivalent to a Google Rich Results Test, a live PageSpeed score or confirmed indexing. No ranking position or time to rank is guaranteed.

References used for the technical approach:

- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/appearance/structured-data/local-business

## Validation delivered

The machine-readable static validation report is `docs/validation.json`. Browser checks covered desktop layout, mobile/tablet layout, mobile service navigation, quote message preparation, gallery filtering and service/area URL preselection. No WhatsApp message was sent during these checks.
