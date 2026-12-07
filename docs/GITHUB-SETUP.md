# rspainting.uk — GitHub setup

The deployable HTML and assets are at the ZIP root. Upload the extracted contents, preserving folders. Do not upload only the ZIP or put an extra enclosing folder around the site.

## Publish the files

Use a public repository for GitHub Free. Configure Pages to deploy from the `main` branch and `/(root)`. Keep the included `CNAME` file and `.nojekyll` file. The website needs no build service, plugins, external fonts or JavaScript packages.

Verify ownership using **account Settings → Pages → Add a domain** and the TXT value GitHub supplies. Add `rspainting.uk` to the repository's Pages custom-domain field before changing its web DNS.

## DNS values

Use these four A records for the root domain:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

For `www`, add a CNAME pointing to **YOUR-GITHUB-USERNAME.github.io**. Replace that placeholder with the actual account name, without a repository path. Keep unrelated mail/MX/TXT records. Remove conflicting web-host records for the same host if present. Do not create a wildcard record.

After propagation and certificate provisioning, enable **Enforce HTTPS**. Check the apex and `www` versions; GitHub should direct the alternate version to the configured custom domain.

Official reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Acceptance check after publishing

- Open the home page and a service page directly by URL.
- Check the logo, images and mobile menu.
- Check that the displayed phone is 07438 218838.
- Open WhatsApp with a test enquiry and confirm the recipient number; do not send test enquiries to a real customer inadvertently.
- Confirm HTTPS, the canonical domain and `/sitemap.xml`.
- Submit the sitemap in Search Console only once the final domain serves the website.

No GitHub repository or domain account was accessed during preparation. DNS, production HTTP redirects, HTTPS certificate issuance and live Google indexing remain deployment tasks.
