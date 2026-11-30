SELYVO homepage, website package
First version, 30 Nov 2026 (build 03ab791bf4)

WHAT THIS IS
The selyvo.com homepage as a static website: plain HTML, CSS and JavaScript, with no server code and no build step.
It is made from the homepage mockup (the design board) and shows the same page in the same 15 languages, with the
same films.

THE ZIPS (15, all unpack into the same folder)
  selyvo-site.zip          the page (index.html, assets/), the shared pictures and the English films
  selyvo-media-CZ.zip      the Czech films
  selyvo-media-DK.zip      the Danish films
  selyvo-media-DE.zip      the German films
  selyvo-media-ES.zip      the Spanish films
  selyvo-media-FR.zip      the French films
  selyvo-media-IT.zip      the Italian films
  selyvo-media-HU.zip      the Hungarian films
  selyvo-media-NL.zip      the Dutch films
  selyvo-media-NO.zip      the Norwegian films
  selyvo-media-PL.zip      the Polish films
  selyvo-media-PT.zip      the Portuguese films
  selyvo-media-RO.zip      the Romanian films
  selyvo-media-SK.zip      the Slovak films
  selyvo-media-SE.zip      the Swedish films

Unpack all of them into the same place. The result:
  README.txt                this text
  SHA256SUMS.txt            a checksum for every file of the site (check a copy with: sha256sum -c SHA256SUMS.txt)
  serve-locally.py          a small web server for trying the site on a computer (see below)
  selyvo-site/              THE WEBSITE: what goes on the web server
    index.html              the page in English (cz/index.html, de/index.html …: the other languages)
    assets/app.js           the page's texts in 15 languages, its layout and its logic
    assets/runtime.js       draws the page
    assets/preact.min.js    Preact 10.29.8, MIT licence (assets/preact-LICENSE.txt)
    assets/fonts/           Plus Jakarta Sans, SIL Open Font Licence (PlusJakartaSans-OFL.txt), served by the site
    media/                  the films (.mp4), their posters (.jpg) and the pictures (.png)

PUBLISHING
1. Unpack every zip into the same folder.
2. Copy the contents of selyvo-site/ to the root of the web server for selyvo.com (the other three files are for
   you, not for the server).
3. Any static web server or CDN can serve it (nginx, Apache, IIS, TomEE/Tomcat, S3 with CloudFront and others).
Check on the server:
- .mp4 is served as video/mp4 with byte ranges (Accept-Ranges: bytes). Common servers do this; Safari and iPhones
  need it to play the films.
- .woff2 is served as font/woff2 and .js as text/javascript. On TomEE/Tomcat, add a woff2 mime-mapping if conf/web.xml
  has none.
- HTTPS.
- Caching: index.html should not be cached long (Cache-Control: no-cache). Everything it loads carries a version in
  its address (?v=...), so assets/ and media/ can be cached for a long time, for example a year.

TRYING IT ON A COMPUTER
Browsers block some things on pages opened from disk, so try it through a web server. In the folder where the
zips were unpacked:  python3 serve-locally.py   then open http://localhost:8080/
(Python 3.7 or newer, nothing to install. Unlike "python3 -m http.server", it answers byte ranges, which the films
need for jumping to a part.)

ADDRESSES AND LANGUAGES
English is at the root (https://selyvo.com/), the other languages in their folders, as on selyvo.com today:
/cz/ /sk/ /de/ /es/ /dk/ /se/ /fr/ /it/ /nl/ /pt/ /pl/ /ro/ /hu/ /no/. A language's page opens in that language. The
root opens in the visitor's browser language when SELYVO has it (and shows that language's address), otherwise in
English. A language picked on the page switches at once, and the address follows. The visitor stays where they are:
the film in front of them goes on in the new language from the start of the chapter they were in (a paused one stays
paused, a finished one finished). A language picked in the footer opens that language's page from its top. The
choice is remembered in the browser (localStorage, key "selyvo-lang"). The page sets no cookies, has no tracking and loads nothing from other sites.

SEARCH ENGINES
- Each language's page is written out in its language, so search engines read it without running it. The live page
  takes its place when it starts.
- Each page has its own title, description, canonical address, hreflang links to the other 14 (and x-default),
  Open Graph and Twitter card (Eva's tour poster in that language) and structured data: SELYVO as an organisation
  with its five contact addresses, the website, the page, and Eva's tour as a video.
- robots.txt, sitemap.xml (each page with its language alternates), favicon.ico, favicon.svg,
  assets/apple-touch-icon.png, assets/icon-192.png and icon-512.png, site.webmanifest.
- The addresses inside them are https://selyvo.com/. On another address the site works as it is, but those should be
  changed (ask for a build for the other address).
- selyvo.com's current function pages (revenue-acceleration.html, spend-control.html, operational-scale.html,
  finance-administration.html, inventory-control.html, compliance-by-design.html, operating-layer.html, in every
  language folder too) lead to the matching part of the new page, so old links and search results keep working.
  If the server allows it, permanent (301) redirects of the same addresses are even better.

CONTACT FORM
"Ask SELYVO" opens selyvo.com's contact form. It is sent exactly as the form on selyvo.com today is: the same form name
(selyvo-contact), the same fields (form-name, language, page, bot-field, first-name, last-name, email, company,
country, topic, message), as a POST to the thank-you page of the page's language (thank-you.html, cz/thank-you.html …).
Whatever receives today's form receives this one. The thank-you pages are not indexed.

THE FILMS IN THIS VERSION
  Sell             EN, CZ, DK, DE, ES, FR, IT, HU, NL, NO, PL, PT, RO, SK, SE
  Buy              EN, CZ, DK, DE, ES, FR, IT, HU, NL, NO, PL, PT, RO, SK, SE
  Stock            EN, CZ, DE, ES, HU, PL, SK
  Projects         EN
  Finance          EN
  AI and plug-ins  EN
  Tour with Eva    EN, CZ, DK, DE, ES, FR, IT, HU, NL, NO, PL, PT, RO, SK, SE
In a language without its own version, a film plays in English, with a note saying so.

UPDATES
A later version comes as the same set of zips. Unpack them over this folder, replacing the files.
