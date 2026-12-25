/* =========================================================
   Poteho — static page generator
   Turns the JS-rendered product / blog detail pages into
   real, crawlable static HTML so Google can index each
   product and each article under its own URL.

   Run:  node build_static.js
   Output:
     products/<id>.html            (EN, canonical)
     products/<id>.zh.html         (ZH)
     blog/<slug>.html             (EN; blog is EN-only)
     sitemap.xml                   (rebuilt with all URLs + hreflang)

   The SPA pages (product.html?... / blog-post.html?...) stay
   as fallback; card links in js/main.js now point here.
   ========================================================= */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const SITE = "https://poteho.com";
const BRAND = "Poteho";

/* Normalize a site-relative asset path to exactly one leading slash.
   Data sources mix "assets/x.jpg" and "/assets/x.jpg"; without this,
   prefixing "/" produces "//assets" and yields https://poteho.com//assets. */
function assetPath(p) {
  return "/" + String(p || "assets/placeholder.svg").replace(/^\/+/, "");
}

/* Build date — embedded as <meta name="poteho-build"> so a redeploy is
   easy to confirm live (and it forces Netlify to refresh every page). */
const BUILD_DATE = new Date().toISOString().slice(0, 10);

/* GA4 measurement ID (provided by site owner) */
const GA4_ID = "G-3SR90925J9";
const GA4 = `  <!-- Google Analytics (GA4) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA4_ID}');
  </script>`;

/* ---------- load i18n dictionary ---------- */
const i18nCode = fs.readFileSync(path.join(ROOT, "js/i18n.js"), "utf8");
const i18n = new Function(
  i18nCode + "\n;return {I18N, FAQ, I18N_LANGS, I18N_LABELS};"
)();
const { I18N, I18N_LANGS, I18N_LABELS } = i18n;
const LANGS = I18N_LANGS; // ["en","zh"]

/* ---------- load data ---------- */
const products = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data/products.json"), "utf8")
).products;
const postsData = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data/posts.json"), "utf8")
);
const posts = (postsData.posts || []).slice().sort((a, b) =>
  a.date < b.date ? 1 : -1
);
const site = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data/site.json"), "utf8")
);

/* ---------- helpers ---------- */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
/* Escape a paragraph but turn safe internal markdown links [text](/path)
   into real anchors. Only same-site paths starting with / are allowed, so
   no untrusted protocol can slip through. Used for blog bodies and FAQs. */
function escMD(s) {
  const tok = [];
  let out = String(s == null ? "" : s).replace(
    /\[([^\]]{1,120})\]\((\/(?:[A-Za-z0-9_\-\.\/\?=]+))\)/g,
    (m, txt, href) => {
      tok.push(
        `<a href="${href}">${esc(txt)}</a>`
      );
      return `\u0000${tok.length - 1}\u0000`;
    }
  );
  out = esc(out);
  return out.replace(/\u0000(\d+)\u0000/g, (m, i) => tok[Number(i)]);
}
function t(lang, key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}
function tf(field, lang) {
  if (field && typeof field === "object")
    return field[lang] || field.en || "";
  return field || "";
}
function trunc(s, n) {
  s = String(s || "");
  return s.length > n ? s.slice(0, n - 1).trim() + "…" : s;
}

/* ---------- crawlable blog cards for index.html / blog.html ----------
   The SPA also renders these cards from data/posts.json. We pre-render the
   same links into the HTML at build time so Google can discover every
   article without executing JavaScript. */
const MONTHS = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];
function postDateStr(iso) {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return "";
  return `${MONTHS[Number(m[2]) - 1] || ""} ${Number(m[3])}, ${m[1]}`.trim();
}
function postCardHTML(post) {
  const img = post.image || postsData.thumb || "/assets/blog-thumb.svg";
  return `
    <a href="/blog/${encodeURIComponent(post.slug)}.html" class="blog-card">
      <div class="thumb"><img src="${esc(img)}" alt="${esc(post.title)}" loading="lazy" /></div>
      <div class="body">
        <div class="meta">${esc(post.category)} · ${esc(post.minutes)} min · ${esc(postDateStr(post.date))}</div>
        <h3>${esc(post.title)}</h3>
        <p>${esc(post.excerpt)}</p>
        <span class="read-more" data-i18n="bl.readmore">Read article →</span>
      </div>
    </a>`;
}
function replaceMarkedSection(file, marker, html) {
  const full = path.join(ROOT, file);
  let src = fs.readFileSync(full, "utf8");
  const re = new RegExp(`<!-- ${marker}:START -->[\\s\\S]*?<!-- ${marker}:END -->`);
  if (!re.test(src)) {
    console.warn(`Warning: ${marker} markers not found in ${file}`);
    return;
  }
  src = src.replace(
    re,
    `<!-- ${marker}:START -->\n${html}\n<!-- ${marker}:END -->`
  );
  fs.writeFileSync(full, src, "utf8");
}
function injectStaticBlogCards() {
  replaceMarkedSection(
    "index.html",
    "STATIC_HOME_BLOG",
    posts.slice(0, 3).map(postCardHTML).join("")
  );
  replaceMarkedSection(
    "blog.html",
    "STATIC_BLOG_GRID",
    posts.map(postCardHTML).join("")
  );
  console.log(
    "Static blog cards injected:",
    posts.length,
    "on blog.html, 3 on index.html"
  );
}

/* ---------- extensionless legacy product redirects ----------
   Google sometimes indexes /products/<slug>.ru without the .html suffix.
   Netlify splats cannot be followed by a literal suffix, so generate the
   explicit 301 rules from the manually maintained .html rules at build time. */
function syncLegacyRedirects() {
  const file = path.join(ROOT, "_redirects");
  const src = fs.readFileSync(file, "utf8");
  const manual = src.split("# GENERATED_LEGACY_EXTENSIONLESS:START")[0];
  const existing = new Set();
  const generated = new Set();

  manual.split(/\r?\n/).forEach((line) => {
    const any = line.match(/^(\/[^\s]+)\s+\S+\s+\d+\s*$/);
    if (any) existing.add(any[1]);
    const old = line.match(/^(\/[^\s]+\.html)\s+\/products\.html\s+301\s*$/);
    if (!old) return;
    const bare = old[1].replace(/\.html$/, "");
    if (!existing.has(bare)) generated.add(bare);
  });

  const block = Array.from(generated)
    .sort()
    .map((p) => `${p}  /products.html  301`)
    .join("\n");
  const re =
    /([#] GENERATED_LEGACY_EXTENSIONLESS:START)[\s\S]*?([#] GENERATED_LEGACY_EXTENSIONLESS:END)/;
  if (!re.test(src)) {
    console.warn("Warning: generated redirect markers not found in _redirects");
    return;
  }
  fs.writeFileSync(
    file,
    src.replace(re, (_m, start, end) => `${start}\n${block}\n${end}`),
    "utf8"
  );
  console.log("Generated extensionless redirects:", generated.size);
}

/* ---------- shared header / footer ---------- */
function header(lang, active, langSwitchHtml) {
  const nav = [
    ["home", "/index.html"],
    ["products", "/products.html"],
    ["blog", "/blog.html"],
    ["about", "/about.html"],
    ["contact", "/contact.html"]
  ]
    .map(
      ([k, href]) =>
        `<a href="${href}" class="${k === active ? "active" : ""}" data-i18n="nav.${k}">${esc(
          t(lang, "nav." + k)
        )}</a>`
    )
    .join("");
  return `  <header class="site-header">
    <div class="container nav">
      <a href="/index.html" class="brand brand-img"><img src="/assets/poteho-logo.png" alt="Poteho" /></a>
      <nav class="nav-links" id="navLinks">${nav}</nav>
      <div class="nav-cta">
        <div class="lang-switch" id="langSwitch">${langSwitchHtml}</div>
        <a href="/contact.html" class="btn btn-primary" data-i18n="nav.quote">${esc(
          t(lang, "nav.quote")
        )}</a>
        <button class="nav-toggle" id="navToggle" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

function footer(lang) {
  const cats = ["rehab", "carriers", "beds", "fences", "apparel"];
  const catLinks = cats
    .map(
      (c) =>
        `<a href="/category.html?cat=${c}" data-i18n="cat.${c}">${esc(t(lang, "cat." + c))}</a>`
    )
    .join("");
  return `  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a href="/index.html" class="brand brand-img"><img src="/assets/poteho-logo-white.png" alt="Poteho" /></a>
        <p data-i18n="footer.desc">${esc(t(lang, "footer.desc"))}</p>
      </div>
      <div><h4 data-i18n="footer.products">${esc(t(lang, "footer.products"))}</h4>${catLinks}</div>
      <div><h4 data-i18n="footer.company">${esc(t(lang, "footer.company"))}</h4>
        <a href="/about.html" data-i18n="footer.aboutus">${esc(t(lang, "footer.aboutus"))}</a>
        <a href="/blog.html" data-i18n="footer.blog">${esc(t(lang, "footer.blog"))}</a>
        <a href="/contact.html" data-i18n="footer.contact">${esc(t(lang, "footer.contact"))}</a>
        <a href="/contact.html" data-i18n="footer.getquote">${esc(t(lang, "footer.getquote"))}</a>
      </div>
      <div><h4 data-i18n="footer.policies">${esc(t(lang, "footer.policies"))}</h4>
        <a href="/cookie.html" data-i18n="footer.cookie">${esc(t(lang, "footer.cookie"))}</a>
        <a href="/privacy.html" data-i18n="footer.privacy">${esc(t(lang, "footer.privacy"))}</a>
        <a href="/shipping.html" data-i18n="footer.shipping">${esc(t(lang, "footer.shipping"))}</a>
        <a href="/returns.html" data-i18n="footer.returns">${esc(t(lang, "footer.returns"))}</a>
        <a href="/terms.html" data-i18n="footer.terms">${esc(t(lang, "footer.terms"))}</a>
        <a href="/size-guide.html" data-i18n="footer.sizeguide">${esc(t(lang, "footer.sizeguide"))}</a>
      </div>
      <div><h4 data-i18n="footer.connect">${esc(t(lang, "footer.connect"))}</h4>
        <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
        <a href="${esc(site.whatsappLink)}" data-i18n="footer.whatsapp">${esc(t(lang, "footer.whatsapp"))}</a>
        <a href="${esc(site.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© ${new Date().getFullYear()} <span data-i18n="footer.rights">${esc(t(lang, "footer.rights"))}</span></span>
      <span data-i18n="footer.slogan">${esc(t(lang, "footer.slogan"))}</span>
    </div>
  </footer>`;
}

/* ---------- product page ---------- */
function productLangSwitch(p, lang) {
  return LANGS.map((L) => {
    const href = `/products/${p.id}${L === "en" ? "" : "." + L}.html`;
    return `<a href="${href}" class="${
      L === lang ? "on" : ""
    }" data-lang="${L}" hreflang="${L}">${I18N_LABELS[L]}</a>`;
  }).join("");
}

function productHreflang(p) {
  const alt = LANGS.map(
    (L) =>
      `<xhtml:link rel="alternate" hreflang="${L}" href="${SITE}/products/${
        p.id
      }${L === "en" ? "" : "." + L}.html" />`
  ).join("\n    ");
  return (
    alt +
    `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/products/${p.id}.html" />`
  );
}

function renderProduct(p, lang) {
  const name = tf(p["name_" + lang] || p.name, lang) || tf(p.name_en, lang);
  const desc = tf(p["description_" + lang] || p.description_en, lang);
  const short = tf(p["short_" + lang] || p.short_en, lang);
  const cat = p.cat;
  const catName = t(lang, "cat." + cat);
  const img = assetPath(p.img || p.images?.[0] || "assets/placeholder.svg");
  const imgAbs = SITE + img;
  const metaDesc = trunc(short || desc, 160);

  const specs = (p.specs || [])
    .map((s) => {
      const k = t(lang, "spec." + s.k) !== "spec." + s.k ? t(lang, "spec." + s.k) : s.k;
      return `<li><span>${esc(k)}</span><span>${esc(s.v)}</span></li>`;
    })
    .join("");

  const moqLi = p.moq
    ? `<li><span>${esc(t(lang, "det.moq"))}</span><span>${esc(p.moq)}</span></li>`
    : "";
  const specList = specs || moqLi
    ? `<ul class="spec-list">${specs}${moqLi}</ul>`
    : "";

  const breadcrumb = `<nav class="breadcrumb">
      <a href="/index.html">${esc(t(lang, "bc.home"))}</a> / <a href="/products.html">${esc(
    t(lang, "bc.products")
  )}</a> / <a href="/category.html?cat=${cat}">${esc(catName)}</a> / <span>${esc(
    name
  )}</span>
    </nav>`;

  const detail = `<div class="detail-grid">
      <div class="detail-media">
        <div class="gallery-main"><img src="${esc(img)}" alt="${esc(
    name
  )} by Poteho" /></div>
        <div class="gallery-thumbs"><img src="${esc(img)}" alt="${esc(
    name
  )} photo 1" class="on" /></div>
      </div>
      <div class="detail-info">
        <span class="eyebrow">${esc(catName)}</span>
        <h1>${esc(name)}</h1>
        <p>${esc(desc)}</p>
        ${specList}
        <a href="/contact.html" class="btn btn-primary">${esc(
    t(lang, "det.quote")
  )}</a>
        <form class="lead-form" name="lead" data-netlify="true" data-netlify-honeypot="bot-field" onsubmit="return handleLeadForm(this)">
          <h3>${esc(t(lang, "lead.title"))}</h3>
          <p>${esc(t(lang, "lead.sub"))}</p>
          <p class="nf-hidden" style="display:none"><label>Leave this empty: <input name="bot-field" /></label></p>
          <input type="hidden" name="form-name" value="lead" />
          <input type="hidden" name="product" value="${esc(name)}" />
          <div class="form-success" id="leadSuccess">${esc(
            t(lang, "lead.success")
          )}</div>
          <div class="field"><label>${esc(
            t(lang, "form.name")
          )}</label><input type="text" name="name" required /></div>
          <div class="field"><label>${esc(
            t(lang, "form.email")
          )}</label><input type="email" name="email" required /></div>
          <div class="field"><label>${esc(
            t(lang, "lead.qty")
          )}</label><input type="text" name="qty" placeholder="${esc(
    t(lang, "lead.qtyPh")
  )}" /></div>
          <div class="field"><label>${esc(
            t(lang, "form.message")
          )}</label><textarea name="message" placeholder="${esc(
    t(lang, "lead.msgPh")
  )}"></textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">${esc(
            t(lang, "form.send")
          )}</button>
          <p class="form-note">${esc(t(lang, "lead.privacy"))}</p>
        </form>
      </div>
    </div>`;

  /* These are request-a-quote catalogue pages: no public price, no reviews.
     Google requires a valid Offer (with price + priceCurrency), a Review, or
     an AggregateRating on Product markup. We deliberately do not invent one,
     so use valid Organization markup instead of incomplete Product markup. */
  const productJSONLD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.company || BRAND,
    url: SITE,
    logo: SITE + "/assets/poteho-logo.png",
    email: site.email,
    telephone: site.phone
  };
  const breadcrumbJSONLD = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t(lang, "bc.home"), item: SITE + "/index.html" },
      { "@type": "ListItem", position: 2, name: t(lang, "bc.products"), item: SITE + "/products.html" },
      { "@type": "ListItem", position: 3, name: catName, item: SITE + "/category.html?cat=" + cat },
      { "@type": "ListItem", position: 4, name: name, item: SITE + "/products/" + p.id + (lang === "en" ? "" : "." + lang) + ".html" }
    ]
  };

  const head = `  <title>${esc(name)} — Poteho</title>
  <link rel="icon" href="/assets/favicon.svg" />
  <meta name="description" content="${esc(metaDesc)}" />
  <link rel="canonical" href="${SITE}/products/${p.id}${
    lang === "en" ? "" : "." + lang
  }.html" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(name)} — Poteho" />
  <meta property="og:description" content="${esc(metaDesc)}" />
  <meta property="og:image" content="${esc(imgAbs)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="alternate" hreflang="en" href="${SITE}/products/${p.id}.html" />
  <link rel="alternate" hreflang="zh" href="${SITE}/products/${p.id}.zh.html" />
  <link rel="alternate" hreflang="x-default" href="${SITE}/products/${p.id}.html" />`;

  /* Reading links: articles that mention this exact product first, then
     same-category articles as a fallback. Keeps product pages from being
     dead ends and passes link equity back to the blog. */
  const ownPosts = posts.filter(
    (b) => b.productId && b.productId.toLowerCase() === p.id.toLowerCase()
  );
  /* Categories that have no keyword articles fall back to the closest
     related range so no product page is a dead end. */
  const CAT_FALLBACK = { beds: "carriers" };
  const fallbackCat = CAT_FALLBACK[p.cat] || p.cat;
  const catPosts = posts.filter(
    (b) => b.productCat && b.productCat === fallbackCat && !ownPosts.includes(b)
  );
  const reading = [...ownPosts, ...catPosts].slice(0, 3);
  const readingHtml = reading.length
    ? `<section class="reading-block"><h2 class="reading-title">${esc(
        t(lang, "reading.title") !== "reading.title" ? t(lang, "reading.title") : "From our journal"
      )}</h2><ul class="reading-list">` +
      reading
        .map(
          (b) =>
            `<li><a href="/blog/${b.slug}.html">${esc(b.title)}</a></li>`
        )
        .join("") +
      `</ul></section>`
    : "";

  return PAGE(lang, "products", head, breadcrumb + detail + readingHtml, productLangSwitch(p, lang), [
    productJSONLD,
    breadcrumbJSONLD
  ]);
}

/* ---------- blog page (EN only) ---------- */
/* Blog articles are written in English only. Switching language here
   keeps the article but translates the shared chrome, and the choice
   persists so the rest of the site stays in that language. */
function blogLangSwitch(slug) {
  return LANGS.map((L) =>
    `<a href="/blog/${slug}.html" class="${L === "en" ? "on" : ""}" data-lang="${L}">${I18N_LABELS[L]}</a>`
  ).join("");
}

function renderBlog(post) {
  const title = post.title;
  const metaDesc = String(post.excerpt || "").trim();
  const img = assetPath(post.image || postsData.thumb || "assets/blog-thumb.svg");
  const imgAbs = SITE + img;
  const dateStr = new Date(post.date + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const meta = `${post.category} · ${post.minutes} min read · ${dateStr}`;

  const bodyHtml = `<img class="post-hero" src="${esc(img)}" alt="${esc(
    title
  )}" loading="lazy" />` +
    post.body
      .map((b) => (b.startsWith("## ") ? `<h2>${escMD(b.slice(3))}</h2>` : `<p>${escMD(b)}</p>`))
      .join("");

  const faqHtml = (post.faq || [])
    .map(
      (f) =>
        `<div class="faq-item"><h3 class="faq-q">${escMD(f.q)}</h3><div class="faq-a">${escMD(
          f.a
        )}</div></div>`
    )
    .join("");
  const faqBlock = (post.faq && post.faq.length)
    ? `<section class="faq-section">
      <div class="section-head" style="text-align:left;margin:20px 0 22px">
        <span class="eyebrow">${esc(t("en", "faq.eyebrow"))}</span>
        <h2>${esc(t("en", "faq.h2.home"))}</h2>
      </div>
      <div class="faq-list">${faqHtml}</div>
    </section>`
    : "";

  const main = `<nav class="breadcrumb"><a href="/index.html" data-i18n="bc.home">${esc(
    t("en", "bc.home")
  )}</a> / <a href="/blog.html" data-i18n="nav.blog">${esc(t("en", "nav.blog"))}</a> / <span>${esc(
    title
  )}</span></nav>
    <span class="eyebrow" style="margin-top:18px">${esc(meta)}</span>
    <h1>${esc(title)}</h1>
    <div id="postBody">${bodyHtml}</div>
    ${faqBlock}
    <p style="margin-top:34px"><a href="/blog.html" class="btn btn-outline" data-i18n="bl.back">${esc(
      t("en", "bl.back")
    )}</a></p>`;

  const articleJSONLD = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    image: imgAbs,
    author: { "@type": "Organization", name: BRAND },
    publisher: {
      "@type": "Organization",
      name: BRAND,
      logo: { "@type": "ImageObject", url: SITE + "/assets/poteho-logo.png" }
    },
    datePublished: post.date,
    description: post.excerpt
  };
  const breadcrumbJSONLD = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("en", "bc.home"), item: SITE + "/index.html" },
      { "@type": "ListItem", position: 2, name: t("en", "nav.blog"), item: SITE + "/blog.html" },
      { "@type": "ListItem", position: 3, name: title, item: SITE + "/blog/" + post.slug + ".html" }
    ]
  };
  const faqJSONLD = (post.faq && post.faq.length)
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      }
    : null;

  const jsonld = [articleJSONLD, breadcrumbJSONLD, faqJSONLD].filter(Boolean);

  const head = `  <title>${esc(title)} — Poteho</title>
  <link rel="icon" href="/assets/favicon.svg" />
  <meta name="description" content="${esc(metaDesc)}" />
  <link rel="canonical" href="${SITE}/blog/${post.slug}.html" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(title)} — Poteho" />
  <meta property="og:description" content="${esc(metaDesc)}" />
  <meta property="og:image" content="${esc(imgAbs)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="alternate" hreflang="en" href="${SITE}/blog/${post.slug}.html" />
  <link rel="alternate" hreflang="x-default" href="${SITE}/blog/${post.slug}.html" />
  <style>
    .article{max-width:760px;margin:0 auto}
    .article h1{margin-top:6px}
    .article h2{margin:34px 0 12px;font-size:1.5rem}
    .article p{margin-bottom:18px}
    .article img{border-radius:var(--radius);margin:22px 0;box-shadow:var(--shadow-sm)}
    .article .post-hero{width:100%;height:auto;display:block;margin:10px 0 26px;object-fit:cover;aspect-ratio:16/9}
    #postBody p{color:var(--ink);font-size:1.03rem;line-height:1.75}
    #postBody h2{font-size:1.32rem;margin-top:30px}
  </style>`;

  return PAGE("en", "blog", head, main, blogLangSwitch(post.slug), jsonld);
}

/* ---------- page shell ---------- */
function PAGE(lang, active, headInner, mainInner, langSwitchHtml, jsonldArr) {
  const jsonld = (jsonldArr || [])
    .map((o) => `  <script type="application/ld+json">\n  ${JSON.stringify(
      o
    )}\n  </script>`)
    .join("\n");
  const htmlLang = lang === "zh" ? "zh-CN" : lang;
  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
  <meta charset="UTF-8" />
  <script src="/js/lang-router.js"></script>
  <meta name="poteho-build" content="${BUILD_DATE}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${headInner}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Nunito+Sans:wght@400;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
  <link rel="stylesheet" href="/css/style.css" />
${jsonld}
${GA4}
</head>
<body>
${header(lang, active, langSwitchHtml)}
  <main class="section">
    <div class="container${active === "blog" ? " article" : ""}">
${mainInner}
    </div>
  </main>
${footer(lang)}
  <script src="/js/i18n.js?v=20261225b"></script>
  <script src="/js/static-chrome.js?v=20261225"></script>
  <script src="/js/tawk.js?v=20261225"></script>
</body>
</html>
`;
}

/* ---------- write product pages ---------- */
const prodDir = path.join(ROOT, "products");
const blogDir = path.join(ROOT, "blog");
fs.mkdirSync(prodDir, { recursive: true });
fs.mkdirSync(blogDir, { recursive: true });

/* Pre-render article links and keep legacy redirects complete. */
injectStaticBlogCards();
syncLegacyRedirects();

let count = 0;
products.forEach((p) => {
  if (!p.id) return;
  LANGS.forEach((lang) => {
    const html = renderProduct(p, lang);
    const fname = p.id + (lang === "en" ? "" : "." + lang) + ".html";
    fs.writeFileSync(path.join(prodDir, fname), html, "utf8");
    count++;
  });
});

posts.forEach((post) => {
  if (!post.slug) return;
  const html = renderBlog(post);
  fs.writeFileSync(path.join(blogDir, post.slug + ".html"), html, "utf8");
  count++;
});

console.log("Generated", count, "static detail pages");

/* ---------- rebuild sitemap.xml ---------- */
function url(loc, lastmod, alternates) {
  let s = `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>`;
  if (alternates)
    alternates.forEach((a) => {
      s += `\n    <xhtml:link rel="alternate" hreflang="${a[0]}" href="${a[1]}" />`;
    });
  s += `\n  </url>`;
  return s;
}

const today = new Date().toISOString().slice(0, 10);
const core = [
  ["/", 1.0],
  ["/products.html", 0.9],
  ["/blog.html", 0.8],
  ["/about.html", 0.7],
  ["/contact.html", 0.7],
  ["/delivery-guide.html", 0.6],
  ["/size-guide.html", 0.6],
  ["/shipping.html", 0.5],
  ["/cookie.html", 0.4],
  ["/privacy.html", 0.4],
  ["/returns.html", 0.4],
  ["/terms.html", 0.4]
];

let urls = "";
core.forEach(([p, prio]) => {
  urls += `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${prio}</priority>\n  </url>\n`;
});

products.forEach((p) => {
  if (!p.id) return;
  const alts = LANGS.map((L) => [
    L,
    `${SITE}/products/${p.id}${L === "en" ? "" : "." + L}.html`
  ]);
  alts.push(["x-default", `${SITE}/products/${p.id}.html`]);
  LANGS.forEach((L) => {
    urls +=
      url(`${SITE}/products/${p.id}${L === "en" ? "" : "." + L}.html`, today, alts) +
      "\n";
  });
});

posts.forEach((post) => {
  if (!post.slug) return;
  urls += url(`${SITE}/blog/${post.slug}.html`, today) + "\n";
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");
console.log("sitemap.xml rebuilt:", (sitemap.match(/<loc>/g) || []).length, "URLs");
