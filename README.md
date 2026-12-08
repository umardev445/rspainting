# RS Painting & Decorating — GitHub Pages website

Domain: https://rspainting.uk  
Phone / WhatsApp: 07438 218838 / +44 7438 218838

## Sab se pehle

ZIP extract karein. Jis folder ke andar `index.html`, `assets`, `CNAME` aur service folders hain, **us folder ke contents** GitHub repository ke root mein upload karein. Sirf ZIP file upload karne se website publish nahi hogi. Koi npm install ya build command required nahi hai.

1. GitHub par ek naya public repository banayein, misal ke taur par `rs-painting`.
2. **Add file → Upload files** se extracted contents upload karein; `index.html` root mein hona chahiye. Commit karein.
3. **Settings → Pages → Build and deployment** mein **Deploy from a branch** select karein. Branch **main**, folder **/(root)** choose karke Save karein.
4. Pages settings mein custom domain **rspainting.uk** save karein. Domain verification aur DNS ki details `docs/GITHUB-SETUP.md` mein hain.
5. Domain provider ke DNS records configure karein. HTTPS available hone par **Enforce HTTPS** enable karein.

`CNAME` domain ke liye tayyar hai. GitHub account aur DNS abhi connect nahi kiye gaye; yeh ZIP upload-ready files hain, live deployment ki confirmation nahi.

## Website mein kya hai?

- 25 main pages: 6 main, 12 service, 7 service-area pages.
- Additional privacy information page aur 404 page.
- Approved dark-green / ivory / gold design, responsive desktop, tablet aur mobile layouts.
- Floating WhatsApp button, homepage-banner Call Us button and click-to-call links. Mobile bottom contact strip removed. CEO photo/details added on Home and About.
- Quote form: details browser mein prepare hoti hain; customer review karta hai, phir WhatsApp khol kar khud send karta hai. Koi email backend ya database nahi.
- Original AI-generated illustrative imagery in compressed responsive WebP sizes.
- Unique titles/descriptions, canonical URLs, share metadata, Organization / Service / WebSite / WebPage / breadcrumb JSON-LD, sitemap and robots.txt.
- Native FAQ accordions, gallery filters, working service/area menu and quote preselection.

## Abhi kin details ka intezar hai?

- Business email provided by the owner: Rashidshaheen.iop@gmail.com. Added to Contact, footer, CEO section and Organization/contact data. Mailbox delivery has not been independently tested.
- Asli project photos aur customer reviews: images clearly illustrative hain aur reviews invented nahi hain. Gallery aur reviews par temporary `noindex,follow` hai; sitemap mein 23 main URLs hain. Genuine content add karne ke baad in dono ko indexable karein.
- Public business address, opening hours, registration/insurance details aur credentials supplied nahi huay, is liye invent nahi kiye gaye.
- Wallpaper installation page requested structure mein included hai; wording installation ko job assessment par confirm karti hai. Owner se actual installation offering confirm karke content update karein.

## Editing aur local preview

Generated HTML directly edit kar sakte hain. Shared styling `assets/style.css` aur interactions `assets/site.js` mein hain.

Windows par folder mein terminal open karke, Python installed ho to:

```sh
python -m http.server 8000
```

Phir http://localhost:8000 open karein. Sirf `index.html` double-click karne se folder-based page navigation har browser mein theek nahi chalti; HTTP preview use karein.

Optional generator `tools/build.py` bhi included hai (Python 3.12+). Pehle usmein text change karein, phir:

```sh
python tools/build.py
python tools/check.py
```

Generator HTML overwrite karega. Direct HTML edits ko preserve karne ke liye unhein generator mein bhi reflect karein. Current build ko host karne ke liye Python ki zaroorat nahi.

## SEO launch

Technical SEO foundation tayyar hai; ranking guaranteed nahi. Live hone ke baad Search Console verification, sitemap submission aur genuine local business information complete karein. `docs/SEO-HANDOVER.md` mein remaining actions aur indexing decisions diye hain.
