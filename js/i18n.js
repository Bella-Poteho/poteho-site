/* =========================================================
   Poteho — i18n (EN / 中文)
   - Pages keep English text in HTML (default + SEO fallback).
   - Elements with data-i18n="key" get their text swapped.
   - data-i18n-ph="key" swaps the placeholder attribute.
   - data-i18n-html="key" swaps innerHTML (for links inside).
   - Language choice is saved in localStorage ("poteho-lang").
   ========================================================= */

const I18N_LANGS = ["en", "zh"];
const I18N_LABELS = { en: "EN", zh: "中文" };

const I18N = {
  /* ---------------- English ---------------- */
  en: {
    "nav.home": "Home", "nav.products": "Products", "nav.blog": "Blog",
    "nav.about": "About", "nav.contact": "Contact", "nav.quote": "Get a Quote",

    "footer.desc": "Poteho specializes in pet rehabilitation gear — blind-dog halos, drop-foot braces, lift harnesses and recovery wear — alongside carriers, beds & mats, fences & leashes and apparel. Wholesale worldwide with low MOQ, custom branding and reliable shipping.",
    "footer.products": "Products", "footer.company": "Company", "footer.connect": "Contact",
    "footer.aboutus": "About us", "footer.blog": "Blog", "footer.contact": "Contact",
    "footer.getquote": "Get a quote", "footer.cookie": "Cookie Policy",
    "footer.email": "Email", "footer.whatsapp": "WhatsApp / WeChat",
    "footer.rights": "Poteho. All rights reserved.",
    "footer.slogan": "Poteho — your pet's best friend",
    "footer.policies": "Policies & Help", "footer.privacy": "Privacy Policy",
    "footer.shipping": "Shipping & Delivery", "footer.returns": "Returns & Refunds",
    "footer.terms": "Terms of Service", "footer.sizeguide": "Size Guide",

    "cat.all": "All", "cat.carriers": "Pet Carriers", "cat.beds": "Pet Beds & Mats",
    "cat.fences": "Pet Fences & Leashes", "cat.apparel": "Pet Apparel", "cat.rehab": "Pet Rehabilitation", "opt.custom": "Custom project",
    "cat.carriers.sub": "Travel in comfort →", "cat.beds.sub": "Rest in comfort →",
    "cat.fences.sub": "Safe walks & boundaries →", "cat.apparel.sub": "Dressed for any weather →",
    "cat.rehab.sub": "Care & recovery →",
    "cat.viewall": "View all products →", "cat.soon": "Coming soon",

    "form.name": "Name *", "form.company": "Company", "form.email": "Email *",
    "form.interest": "Product interest *", "form.select": "Select a category…",
    "form.qty": "Estimated quantity", "form.qtyPh": "e.g. 1,000 units",
    "form.message": "Message", "form.msgPh": "Target market, customization, timeline...",
    "form.send": "Send Inquiry",
    "form.note": "Your inquiry goes straight to our team. We'll reply within one business day.",
    "form.success": "Thanks! Your inquiry has been sent. We'll reply within one business day.",
    "form.required": "Fields marked * are required.", "form.wholesale": "Wholesale inquiry",

    "lead.title": "Quick quote on this item",
    "lead.sub": "Leave your details and we'll reply within one business day.",
    "lead.qty": "Quantity / MOQ", "lead.qtyPh": "e.g. 500 units",
    "lead.msgPh": "Target market, customization needs...",
    "lead.success": "Thanks! Your request has been received.",
    "lead.privacy": "We never share your information.",

    "prod.eyebrow": "Catalog", "prod.h2": "Pet supplies catalog",
    "prod.p": "37 products in five categories from the Poteho catalogue — rehabilitation gear (blind-dog halos, drop-foot braces, lift harnesses, recovery wear), carriers, beds and mats, fences and leashes, and apparel.",
    "prod.ctaH2": "Can't find what you need?",
    "prod.ctaP": "Send us your spec or idea — we develop custom pet products every week.",
    "prod.ctaBtn": "Start a Custom Project",
    "card.quote": "Request a Quote",

    "cpage.eyebrow": "Category", "cpage.count": "products in this category",
    "cpage.empty": "No products in this category yet — more coming soon.",

    "det.from": "From {p} / unit", "det.moq": "MOQ", "det.quote": "Request Wholesale Price",
    "bc.home": "Home", "bc.products": "Products",

    "spec.Material": "Material", "spec.Sizes": "Sizes", "spec.Size": "Size",
    "spec.Cover": "Cover", "spec.Care": "Care", "spec.Custom": "Customization",
    "spec.Lead time": "Lead time", "spec.Hardware": "Hardware", "spec.Capacity": "Capacity",
    "spec.Filter": "Filter", "spec.Set": "Set", "spec.Length": "Length",
    "spec.Wheels": "Wheels", "spec.Load": "Load capacity", "spec.Fabric": "Fabric",
    "spec.Feature": "Feature",

    "hero.eyebrow": "Pet Rehabilitation & Supplies · Wholesale Supplier",
    "hero.h1": "Pet rehab gear and everyday essentials, made with care",
    "hero.p": "From rehabilitation aids — blind-dog halos, drop-foot braces, lift harnesses and recovery wear — to carriers, beds, leashes and apparel, Poteho helps retailers and brands source the full catalogue with low MOQs, custom branding and worldwide shipping.",
    "hero.browse": "Browse Products", "hero.quote": "Request Wholesale Price",
    "hero.stat1": "Founded", "hero.stat2": "Years export experience", "hero.stat3": "Export countries",

    "why.eyebrow": "Why Poteho", "why.h2": "A sourcing partner, not just a supplier",
    "why.p": "Choosing a supplier comes down to trust. Beijing PTH International Co., Ltd has made pet supplies since 2020, ships to 30+ countries, and checks every product piece by piece. Order a sample or a full container — you'll get quality you can trust and friendly, dependable service.",
    "feat1t": "Quality checked", "feat1p": "Every product is checked piece by piece by our own QC team before it leaves the factory.",
    "feat2t": "Custom branding", "feat2p": "Custom colors, packaging and logo. Bring your brand, we build the product.",
    "feat3t": "Global shipping", "feat3p": "Flexible by air or sea, with full documentation for smooth customs clearance.",
    "feat4t": "Real support", "feat4p": "A dedicated rep replies within one business day, from quote to delivery.",

    "shop.eyebrow": "Shop by category", "shop.h2": "Everything your customers' pets need",
    "best.eyebrow": "Best sellers", "best.h2": "Featured products",
    "best.p": "Our most-requested items from retailers around the world.",
    "best.all": "View all products",
    "blogsec.eyebrow": "From the blog", "blogsec.h2": "Stories from life with pets",

    "homecta.h2": "Ready to stock premium pet gear?",
    "homecta.p": "Tell us what you need and get a tailored wholesale quote within one business day.",
    "homecta.btn1": "Get a Free Quote", "homecta.btn2": "Explore Catalog",

    "cookie.msg": "We use cookies to improve your experience and analyze traffic. See our",
    "cookie.policy": "Cookie Policy",
    "cookie.accept": "Accept", "cookie.decline": "Decline",

    "ab.eyebrow": "Our story", "ab.h1": "Built by people who actually love pets",
    "ab.p1": "Poteho was founded in 2020 with one simple idea: pet products should be safe, durable and nice to look at. In just a few years we've grown into a trusted partner for brands and retailers across the world. Today, pet rehabilitation is at the heart of what we do — blind-dog halos, drop-foot braces, lift harnesses and recovery wear designed to give dogs comfort, mobility and dignity — alongside our carriers, beds, leashes and apparel.",
    "ab.p2": "We're still picky about materials, and we still treat every order — whether it's 100 units or 100,000 — like it matters. Because it does.",
    "ab.work": "Work with us",
    "abw.eyebrow": "What we do", "abw.h2": "From concept to container",
    "abf1t": "Product development", "abf1p": "Share a sketch or an idea; our team handles structure, materials and sampling.",
    "abf2t": "Branding & packaging", "abf2p": "Logo, hangtags, boxes and barcodes — your brand, shelf-ready.",
    "abf3t": "Manufacturing", "abf3p": "Reliable manufacturing with in-house QC at every stage of production.",
    "abf4t": "Logistics", "abf4p": "Air or sea, DDP or FOB, with paperwork handled for smooth clearance.",
    "abn.eyebrow": "By the numbers", "abn.h2": "A track record you can lean on",
    "num.founded": "Founded", "num.brands": "Years export experience",
    "num.countries": "Export countries", "num.ontime": "On-time delivery",
    "abcta.h2": "Let's build your next product line",
    "abcta.p": "Tell us what you're planning — we'll show you how to get there.",
    "abcta.btn": "Get in Touch",

    "ct.eyebrow": "Get a quote", "ct.h2": "Tell us what you need",
    "ct.p": "Fill in the form and we'll send a tailored quote within one business day.",
    "ct.reach": "Reach us directly", "ct.email": "Email", "ct.wa": "WhatsApp / WeChat",
    "ct.address": "Address", "ct.response": "Response time", "ct.within24": "Within 24 hours",
    "ct.prefer": "Prefer email? Just send your product interest, target quantity and market — we'll take it from there.",

    "bl.eyebrow": "Journal", "bl.h2": "Stories and guides about life with pets",
    "bl.p": "Notes on cats, dogs, and the everyday life we share with them.",
    "bl.readmore": "Read article →", "bl.back": "← Back to all articles",
    /* privacy.html — en */
    "pol.privacy.title": "Privacy Policy",
    "pol.privacy.intro": "Last updated: December 2026. This Privacy Policy explains how Beijing PTH International Co., Ltd (\"Poteho\", \"we\", \"us\") collects, uses and protects information when you visit poteho.com or contact our sales team.",
    "pol.privacy.h1": "Information we collect",
    "pol.privacy.p1": "When you submit an inquiry or contact form, we collect the details you choose to provide: your name, company name, email address, phone or WhatsApp number, product interest, estimated quantity and message. We use this information solely to reply to your inquiry, prepare quotations, arrange samples and manage your order.",
    "pol.privacy.p2": "When you browse our site, standard technical data (such as IP address, browser type, device type, pages viewed and referring URL) may be processed by our hosting provider Netlify and by Google Analytics 4 (GA4) in aggregate form to help us understand site traffic and improve the site. If you use our live chat, Tawk.to processes your chat messages to deliver the service.",
    "pol.privacy.h2": "How we use your information",
    "pol.privacy.li1": "To respond to wholesale inquiries, send quotes, product specifications and samples.",
    "pol.privacy.li2": "To communicate about orders, production, shipping and after-sales support.",
    "pol.privacy.li3": "To measure website performance through aggregated analytics and improve our content.",
    "pol.privacy.li4": "To send product updates only if you have explicitly asked us to. We do not sell or rent your contact details to any third party.",
    "pol.privacy.h3": "Cookies and analytics",
    "pol.privacy.p3": "We use essential cookies for site preferences (such as your language choice) and analytics cookies through GA4. You can accept or decline non-essential cookies through the consent banner or your browser settings. See our Cookie Policy for details.",
    "pol.privacy.h4": "Data sharing and retention",
    "pol.privacy.p4": "We share information only with service providers necessary to operate this website and our business (Netlify for hosting and forms, Google Analytics for aggregated traffic measurement, Tawk.to for live chat). We retain inquiry records for as long as needed to handle your business relationship and comply with applicable accounting and export regulations.",
    "pol.privacy.h5": "Your rights",
    "pol.privacy.p5": "Depending on your location (including the EU/EEA, UK and California), you may have the right to access, correct, export or delete your personal data, and to object to direct marketing. To exercise any of these rights, email info@poteho.com. We will verify and respond within a reasonable period.",
    "pol.privacy.h6": "Contact",
    "pol.privacy.p6": "Beijing PTH International Co., Ltd (Poteho) · No. 6 Zhengda Road, Shijingshan District, Beijing, China · Email: info@poteho.com · WhatsApp: +86 18910404220. For our full terms, see Terms of Service and Cookie Policy.",
    /* shipping.html — en */
    "pol.shipping.title": "Shipping & Delivery",
    "pol.shipping.intro": "We ship wholesale pet supplies from China to 30+ countries across North America, Europe, the Middle East, Oceania and Asia. Lead times below are typical estimates confirmed with every quotation.",
    "pol.shipping.h1": "Lead times",
    "pol.shipping.li1": "Samples: usually 7–14 days, including basic customization such as logo printing.",
    "pol.shipping.li2": "Bulk production: usually 25–40 days after deposit and final artwork approval, depending on order quantity and customization.",
    "pol.shipping.li3": "Sea freight: typically 20–45 days to major ports, plus local customs clearance and delivery.",
    "pol.shipping.li4": "Air freight / express: typically 12–18 days, recommended for samples and urgent small orders.",
    "pol.shipping.h2": "Shipping terms (Incoterms)",
    "pol.shipping.p1": "We support EXW, FOB, CIF and DDP, as well as other terms by agreement. Your quotation will state the Incoterm, port of loading, estimated transit time and shipping cost clearly. Freight rates are confirmed at the time of shipment because market rates fluctuate.",
    "pol.shipping.h3": "Export documentation",
    "pol.shipping.p2": "Standard export documents include commercial invoice, packing list, bill of lading or air waybill, and certificate of origin where required. We can support third-party inspections (such as SGS) and material or safety test documentation on request, subject to the requirements of your destination market.",
    "pol.shipping.h4": "Packaging and inspection",
    "pol.shipping.p3": "Every order is checked piece by piece by our in-house QC team before packing. Carton dimensions, gross/net weight and carton count are provided in the packing list so you can plan warehouse receiving and landed cost.",
    "pol.shipping.h5": "Questions about shipping",
    "pol.shipping.p4": "Tell us your destination port, target quantity and preferred Incoterm via our contact form or info@poteho.com, and we will confirm the best option within one business day. See also Returns & Refunds and Terms of Service.",
    /* returns.html — en */
    "pol.returns.title": "Returns & Refunds",
    "pol.returns.intro": "Last updated: December 2026. This policy applies to wholesale orders placed directly with Poteho. Because we are a B2B manufacturer and exporter, orders are produced to confirmed specifications rather than sold as retail consumer goods.",
    "pol.returns.h1": "Quality issues and claims",
    "pol.returns.p1": "Please inspect your shipment upon arrival. If you find a manufacturing defect, wrong item or quantity shortage, contact info@poteho.com within 7 calendar days of delivery with your order number, photos or video, and a brief description. We will review the evidence and respond within one business day.",
    "pol.returns.p2": "For confirmed quality issues, we will at our option (a) replace the defective units in your next shipment, (b) issue a credit note against a future order, or (c) arrange a refund for the affected items. Return freight for confirmed manufacturing defects is borne by Poteho.",
    "pol.returns.h2": "Custom and private-label orders",
    "pol.returns.p3": "Products made to your specifications — including custom logos, colors, packaging, hangtags or ODM developments — cannot be returned or refunded once production has started, except for confirmed manufacturing defects. We therefore strongly recommend approving a physical sample before bulk production.",
    "pol.returns.h3": "Non-defective returns",
    "pol.returns.p4": "Unopened standard catalog items may be considered for return within 14 days of delivery only with our prior written approval. Return shipping, customs duties and a restocking fee will be the buyer's responsibility. We do not accept returns on used goods, clearance items or orders more than 14 days after delivery.",
    "pol.returns.h4": "Order changes and cancellation",
    "pol.returns.p5": "Orders may be modified or cancelled free of charge before production starts. Once materials are purchased or production has begun, any cancellation will cover costs already incurred, including materials, labor and customization.",
    "pol.returns.h5": "Contact",
    "pol.returns.p6": "For any claim or question, email info@poteho.com with your order reference. See also Shipping & Delivery and Terms of Service.",
    /* terms.html — en */
    "pol.terms.title": "Terms of Service",
    "pol.terms.intro": "Last updated: December 2026. By using poteho.com or placing an order with Beijing PTH International Co., Ltd (\"Poteho\"), you agree to these terms. We recommend reading them together with our Shipping & Delivery, Returns & Refunds and Privacy Policy.",
    "pol.terms.h1": "Quotations and orders",
    "pol.terms.p1": "Product listings, specifications and images on this website are for reference. Prices are not published online because wholesale pricing depends on quantity, customization, packaging and destination market. A binding order is formed only after we issue a written proforma invoice and both parties confirm it in writing.",
    "pol.terms.p2": "Quotations are valid for the period stated in the quote (normally 30 days unless specified). Product specifications, materials and packaging may be adjusted by mutual agreement before production begins.",
    "pol.terms.h2": "Minimum order quantity and payment",
    "pol.terms.p3": "MOQs are set per product and typically range from 200 to 500 units. We commonly work with T/T bank transfer — usually a deposit to start production and the balance against shipping documents, or other terms agreed in writing. Bank charges and transfer fees are borne by the buyer unless otherwise stated.",
    "pol.terms.h3": "Customization and intellectual property",
    "pol.terms.p4": "If you provide a logo, artwork or design for OEM/ODM production, you confirm that you hold the rights to use it. Poteho retains ownership of our own product designs, drawings, photographs and website content. Custom tooling and molds developed specifically for your order remain your property once fully paid for, unless otherwise agreed.",
    "pol.terms.h4": "Compliance and product standards",
    "pol.terms.p5": "Buyers are responsible for confirming that products comply with the laws, safety standards, labeling and import requirements of their destination market. We can provide material documentation and support third-party testing on request.",
    "pol.terms.h5": "Website use and liability",
    "pol.terms.p6": "You may use this site to browse our catalogue and submit inquiries for lawful business purposes. We aim to keep information accurate but do not warrant that every detail is error-free. To the extent permitted by law, Poteho is not liable for indirect or consequential losses arising from use of this website or from shipping delays beyond our reasonable control.",
    "pol.terms.h6": "Governing law and contact",
    "pol.terms.p7": "These terms are governed by the laws of the People's Republic of China, unless otherwise agreed in writing. Questions? Email info@poteho.com or visit our contact page.",
    /* size-guide.html — en */
    "pol.sizeguide.title": "Size Guide",
    "pol.sizeguide.intro": "A good fit keeps pets safe and comfortable — and reduces returns for your store. Use the measuring tips below, then check the exact dimensions listed on each product page before ordering.",
    "pol.sizeguide.h1": "How to measure",
    "pol.sizeguide.li1": "Neck girth: measure around the base of the neck where a collar or halo sits; leave two fingers of room.",
    "pol.sizeguide.li2": "Chest girth: measure around the widest part of the chest, just behind the front legs.",
    "pol.sizeguide.li3": "Back length: measure from the base of the neck (not the top of the head) to the base of the tail.",
    "pol.sizeguide.li4": "Head circumference (for blind-dog halos): measure around the head just above the eyes and around the muzzle as directed on the product page.",
    "pol.sizeguide.li5": "Weight: weigh your pet on a flat surface and use it as a cross-check, not the only sizing input.",
    "pol.sizeguide.h2": "Dog apparel & recovery wear",
    "pol.sizeguide.p1": "Choose the size by back length and chest girth first, then check neck girth. If your dog falls between two sizes or has a broad chest (e.g. Bulldog, French Bulldog), choose the larger size. For post-surgery recovery suits, allow extra room for bandages or dressings.",
    "pol.sizeguide.h3": "Harnesses, lift slings & halos",
    "pol.sizeguide.p2": "Harnesses and lift slings are sized by chest girth and body length; adjustable straps should still leave a two-finger gap. Blind-dog halos need accurate head and muzzle measurements so the bumper sits clear of the eyes and ears without slipping off.",
    "pol.sizeguide.h4": "Carriers & backpacks",
    "pol.sizeguide.p3": "Compare your pet's body length plus height with the interior dimensions of the carrier, not the exterior box. Leave enough room for the pet to turn around and lie down comfortably. Always check the airline's current cabin requirements before travel; an \"airline-approved\" label is not a guarantee on its own.",
    "pol.sizeguide.h5": "Wholesale & custom sizing",
    "pol.sizeguide.p4": "We offer mixed-size packs for many apparel and harness styles so retailers can stock a full size run. Need custom sizing or a private-label size chart? Send your measurements and target market to info@poteho.com and we will advise on feasible adjustments.",
    "pol.sizeguide.h6": "Need help?",
    "pol.sizeguide.p5": "Not sure which size to order? Send your pet's measurements or your target customer's size distribution to info@poteho.com — we will recommend the right mix within one business day.",
  },

  /* ---------------- 中文 ---------------- */
  zh: {
    "nav.home": "首页", "nav.products": "产品中心", "nav.blog": "博客",
    "nav.about": "关于我们", "nav.contact": "联系我们", "nav.quote": "获取报价",

    "footer.desc": "Poteho 专注宠物康复用品 — 导盲犬光环项圈、垂足护具、助行背带、术后康复服，同时提供外出包、窝垫、围栏牵引与宠物服饰。面向全球零售商和品牌批发，低起订量、支持定制品牌、发货可靠。",
    "footer.products": "产品分类", "footer.company": "公司", "footer.connect": "联系方式",
    "footer.aboutus": "关于我们", "footer.blog": "博客", "footer.contact": "联系我们",
    "footer.getquote": "获取报价", "footer.cookie": "Cookie 政策",
    "footer.email": "邮箱", "footer.whatsapp": "WhatsApp / 微信",
    "footer.rights": "Poteho 版权所有。",
    "footer.slogan": "Poteho — 您宠物的最佳伙伴",
    "footer.policies": "政策与支持", "footer.privacy": "隐私政策",
    "footer.shipping": "物流与交付", "footer.returns": "退换货与退款",
    "footer.terms": "服务条款", "footer.sizeguide": "尺码指南",

    "cat.all": "全部", "cat.carriers": "宠物外出包", "cat.beds": "宠物窝垫",
    "cat.fences": "围栏与牵引", "cat.apparel": "宠物服饰", "cat.rehab": "宠物康复", "opt.custom": "定制项目",
    "cat.carriers.sub": "舒适出行 →", "cat.beds.sub": "安心休憩 →",
    "cat.fences.sub": "安全随行 →", "cat.apparel.sub": "四季有衣 →",
    "cat.rehab.sub": "护理与康复 →",
    "cat.viewall": "查看全部产品 →", "cat.soon": "即将上线",

    "form.name": "姓名 *", "form.company": "公司", "form.email": "邮箱 *",
    "form.interest": "感兴趣的产品 *", "form.select": "请选择分类…",
    "form.qty": "预计数量", "form.qtyPh": "如 1,000 个",
    "form.message": "留言", "form.msgPh": "目标市场、定制需求、时间安排...",
    "form.send": "发送询盘",
    "form.note": "您的询盘会直接送达我们团队，我们会在一个工作日内回复。",
    "form.success": "感谢您的询盘！我们会在一个工作日内回复。",
    "form.required": "带 * 为必填项。", "form.wholesale": "批发询盘",

    "lead.title": "该产品快速询价",
    "lead.sub": "留下您的联系方式，我们会在一个工作日内回复。",
    "lead.qty": "数量 / 起订量", "lead.qtyPh": "如 500 个",
    "lead.msgPh": "目标市场、定制需求...",
    "lead.success": "感谢！您的询价已收到。",
    "lead.privacy": "我们绝不泄露您的信息。",

    "prod.eyebrow": "产品目录", "prod.h2": "宠物用品产品目录",
    "prod.p": "Poteho 画册共 37 款产品，分五大类：宠物康复（导盲光环项圈、垂足护具、助行背带、康复服）、宠物外出包、窝垫、围栏与牵引、宠物服饰。",
    "prod.ctaH2": "没有找到想要的产品？",
    "prod.ctaP": "把您的规格或想法发给我们 — 我们每周都在开发新的宠物产品。",
    "prod.ctaBtn": "启动定制项目",
    "card.quote": "询价",

    "cpage.eyebrow": "产品分类", "cpage.count": "款产品",
    "cpage.empty": "该分类暂无产品 — 更多产品即将上架。",

    "det.from": "{p} / 个 起", "det.moq": "起订量", "det.quote": "获取批发价",
    "bc.home": "首页", "bc.products": "产品中心",

    "spec.Material": "材质", "spec.Sizes": "尺寸", "spec.Size": "尺寸",
    "spec.Cover": "外套", "spec.Care": "洗护", "spec.Custom": "定制",
    "spec.Lead time": "生产周期", "spec.Hardware": "五金件", "spec.Capacity": "容量",
    "spec.Filter": "滤芯", "spec.Set": "套装", "spec.Length": "长度",
    "spec.Wheels": "轮子", "spec.Load": "承重", "spec.Fabric": "面料",
    "spec.Feature": "特点",

    "hero.eyebrow": "宠物康复与用品 · 批发供应商",
    "hero.h1": "宠物康复用品与日常必需品，用心打造",
    "hero.p": "从康复用品 — 导盲犬光环项圈、垂足护具、助行背带、术后康复服 — 到外出包、窝垫、牵引绳与宠物服饰，Poteho 帮助零售商和品牌以低起订量、定制品牌服务与全球配送，采购全品类宠物用品。",
    "hero.browse": "浏览产品", "hero.quote": "获取批发价",
    "hero.stat1": "成立年份", "hero.stat2": "年出口经验", "hero.stat3": "出口国家",

    "why.eyebrow": "为什么选择 Poteho", "why.h2": "采购伙伴，而不只是供应商",
    "why.p": "选择供应商，关键看信任。我们自 2020 年起生产宠物用品，产品出口 30 多个国家，每一件都经我们逐件检查。无论下样品单还是整柜订单，你都能得到值得信赖的品质，以及友好可靠的服务。",
    "feat1t": "品质把关", "feat1p": "每件产品出厂前，都由我们自己的质检团队逐件检查。",
    "feat2t": "品牌定制", "feat2p": "定制颜色、包装和logo。您带来品牌，我们做出产品。",
    "feat3t": "全球发货", "feat3p": "空运海运灵活安排，单证齐全，清关顺畅。",
    "feat4t": "贴心服务", "feat4p": "专属业务员一个工作日内回复，从报价到交付全程跟进。",

    "shop.eyebrow": "按分类选购", "shop.h2": "客户宠物需要的一切，这里都有",
    "best.eyebrow": "热销爆款", "best.h2": "推荐产品",
    "best.p": "全球零售商最常采购的款式。",
    "best.all": "查看全部产品",
    "blogsec.eyebrow": "来自博客", "blogsec.h2": "陪伴宠物的日常故事",

    "homecta.h2": "准备好采购优质宠物用品了吗？",
    "homecta.p": "告诉我们您的需求，一个工作日内获取专属批发报价。",
    "homecta.btn1": "免费获取报价", "homecta.btn2": "浏览产品目录",

    "cookie.msg": "我们使用 Cookie 来改善体验并分析流量。详见",
    "cookie.policy": "Cookie 政策",
    "cookie.accept": "接受", "cookie.decline": "拒绝",

    "ab.eyebrow": "我们的故事", "ab.h1": "由真正爱宠物的人创立",
    "ab.p1": "Poteho 创立于 2020 年，初心很简单：宠物产品应当安全、耐用又好看。短短几年，我们已成长为全球品牌与零售商信赖的合作伙伴。如今，宠物康复是我们业务的核心 — 导盲犬光环项圈、垂足护具、助行背带与术后康复服，帮助犬只重获舒适、行动能力与尊严 — 同时涵盖外出包、窝垫、牵引绳与宠物服饰。",
    "ab.p2": "我们依然对材料很挑剔，依然把每一个订单 — 无论是 100 个还是 10 万个 — 都当作大事来办。因为它确实重要。",
    "ab.work": "与我们合作",
    "abw.eyebrow": "我们做什么", "abw.h2": "从创意到集装箱",
    "abf1t": "产品开发", "abf1p": "发来草图或想法，我们的团队负责结构、材料与打样。",
    "abf2t": "品牌与包装", "abf2p": "logo、吊牌、彩盒与条码 — 让您的品牌直接上架。",
    "abf3t": "生产制造", "abf3p": "可靠生产，每一道工序都有自品质检。",
    "abf4t": "物流运输", "abf4p": "空运海运、DDP 或 FOB，单证齐全清关顺畅。",
    "abn.eyebrow": "数据说话", "abn.h2": "值得信赖的业绩",
    "num.founded": "创立年份", "num.brands": "年出口经验",
    "num.countries": "出口国家", "num.ontime": "准时交付率",
    "abcta.h2": "一起打造您的下一条产品线",
    "abcta.p": "说说您的计划 — 我们告诉您怎么实现。",
    "abcta.btn": "联系我们",

    "ct.eyebrow": "获取报价", "ct.h2": "告诉我们您的需求",
    "ct.p": "填写表单，我们会在一个工作日内发送专属报价。",
    "ct.reach": "直接联系我们", "ct.email": "邮箱", "ct.wa": "WhatsApp / 微信",
    "ct.address": "公司地址", "ct.response": "响应时间", "ct.within24": "24 小时内",
    "ct.prefer": "更习惯发邮件？直接发送感兴趣的产品、目标数量和市场 — 剩下的交给我们。",

    "bl.eyebrow": "专栏", "bl.h2": "关于与宠物相伴的故事与指南",
    "bl.p": "关于猫、狗，以及我们与它们共同生活的日常。",
    "bl.readmore": "阅读全文 →", "bl.back": "← 返回全部文章",
    /* privacy.html — zh */
    "pol.privacy.title": "隐私政策",
    "pol.privacy.intro": "最后更新：2026 年 12 月。本隐私政策说明北京PTH国际有限公司（Poteho，「我们」）在您访问 poteho.com 或联系销售团队时如何收集、使用和保护您的信息。",
    "pol.privacy.h1": "我们收集的信息",
    "pol.privacy.p1": "当您提交询盘或联系表单时，我们会收集您主动填写的信息：姓名、公司名称、电子邮箱、电话或 WhatsApp、感兴趣的产品、预计数量及留言。这些信息仅用于回复询盘、提供报价、安排寄样和跟进订单。",
    "pol.privacy.p2": "浏览网站时，托管方 Netlify 与 Google Analytics 4（GA4）可能以汇总方式处理标准技术数据（如 IP 地址、浏览器与设备类型、访问页面及来源网址），用于了解流量并改进网站。若使用在线客服，Tawk.to 会处理对话内容以提供客服功能。",
    "pol.privacy.h2": "信息的使用方式",
    "pol.privacy.li1": "回复批发询盘，发送报价、产品规格与样品。",
    "pol.privacy.li2": "就订单、生产、物流及售后进行沟通。",
    "pol.privacy.li3": "通过汇总数据分析网站表现，优化内容与体验。",
    "pol.privacy.li4": "仅在您明确要求时发送产品更新。我们不会向任何第三方出售或出租您的联系信息。",
    "pol.privacy.h3": "Cookie 与分析工具",
    "pol.privacy.p3": "我们使用必要 Cookie 保存语言选择等偏好，并通过 GA4 使用分析 Cookie。您可以通过首次访问的同意横幅或浏览器设置拒绝非必要 Cookie，详见 Cookie Policy（Cookie 政策）。",
    "pol.privacy.h4": "信息共享与保留",
    "pol.privacy.p4": "我们仅与运营网站和业务所必需的服务商共享信息：Netlify（托管与表单）、Google Analytics（汇总流量统计）、Tawk.to（在线客服）。询盘记录将按维护业务关系及遵守会计与出口法规所需期限保留。",
    "pol.privacy.h5": "您的权利",
    "pol.privacy.p5": "根据您所在地区（包括欧盟/欧洲经济区、英国及美国加州）的法律，您可能享有访问、更正、导出或删除个人数据以及反对营销的权利。如需行使，请发送邮件至 info@poteho.com，我们将核实并在合理期限内回复。",
    "pol.privacy.h6": "联系我们",
    "pol.privacy.p6": "北京PTH国际有限公司（Poteho）· 中国北京市石景山区政达路 6 号 · 邮箱：info@poteho.com · WhatsApp：+86 18910404220。另请参阅服务条款与 Cookie 政策。",
    /* shipping.html — zh */
    "pol.shipping.title": "物流与交付",
    "pol.shipping.intro": "我们从中国向北美、欧洲、中东、大洋洲及亚洲等 30 多个国家发运批发宠物用品。以下交期为常见参考，具体以每份报价单确认为准。",
    "pol.shipping.h1": "交期参考",
    "pol.shipping.li1": "样品：通常 7–14 天，含基础定制（如印 LOGO）。",
    "pol.shipping.li2": "大货生产：收到定金并确认最终设计稿后通常 25–40 天，视数量与定制复杂度而定。",
    "pol.shipping.li3": "海运：至主要港口通常 20–45 天，另加目的港清关与派送时间。",
    "pol.shipping.li4": "空运 / 快递：通常 12–18 天，适合样品与紧急小批量订单。",
    "pol.shipping.h2": "贸易条款（Incoterms）",
    "pol.shipping.p1": "支持 EXW、FOB、CIF、DDP，其他条款可协商。报价单会明确标注贸易条款、装运港、预计运输时间与运费。因海运/空运价格波动，运费以出运时确认为准。",
    "pol.shipping.h3": "出口单证",
    "pol.shipping.p2": "常规出口单证包括商业发票、装箱单、提单或空运单，以及目的国需要的原产地证。可根据目标市场要求配合第三方验货（如 SGS）及材料/安全检测文件。",
    "pol.shipping.h4": "包装与验货",
    "pol.shipping.p3": "每批货物在装箱前均经过内部质检团队逐件检验。装箱单会提供外箱尺寸、毛重/净重与箱数，方便您核算到岸成本与安排收货。",
    "pol.shipping.h5": "物流咨询",
    "pol.shipping.p4": "请通过联系表单或 info@poteho.com 告知目的港、目标数量与期望贸易条款，我们将在一个工作日内回复可行方案。另见退换货与服务条款。",
    /* returns.html — zh */
    "pol.returns.title": "退换货与退款",
    "pol.returns.intro": "最后更新：2026 年 12 月。本政策适用于直接向 Poteho 下单的批发客户。作为 B2B 生产与出口商，我们按确认的规格生产，而非零售模式销售。",
    "pol.returns.h1": "质量问题与索赔",
    "pol.returns.p1": "请于收货时验货。如发现制造缺陷、发错货品或数量短缺，请在交付后 7 个自然日内发送邮件至 info@poteho.com，附上订单号、照片或视频及简要说明。我们将在核实后一个工作日内回复。",
    "pol.returns.p2": "经确认属于制造质量问题的，我们将视情况选择：(a) 在下一批货中补发不良品；(b) 出具货抵凭证供后续订单抵扣；(c) 对受影响货品退款。确属制造缺陷的退货运费由 Poteho 承担。",
    "pol.returns.h2": "定制与贴牌订单",
    "pol.returns.p3": "按您指定规格生产的商品（含定制 LOGO、颜色、包装、吊牌或 ODM 开发品），一旦投产，除经确认的制造缺陷外不支持退换或退款。因此我们强烈建议大货前先确认实物样品。",
    "pol.returns.h3": "非质量问题的退货",
    "pol.returns.p4": "未拆封的标准目录产品，仅在获得我方事先书面同意后，可于收货后 14 天内申请退货；退货运费、关税及重新入库费用由买方承担。已使用商品、清仓品及收货超过 14 天的订单不接受退货。",
    "pol.returns.h4": "订单变更与取消",
    "pol.returns.p5": "生产开始前可免费修改或取消订单。一旦已采购原料或开始生产，取消订单需承担已发生的材料、人工及定制费用。",
    "pol.returns.h5": "联系我们",
    "pol.returns.p6": "如有任何索赔或疑问，请附订单号发邮件至 info@poteho.com。另见物流与交付、服务条款。",
    /* terms.html — zh */
    "pol.terms.title": "服务条款",
    "pol.terms.intro": "最后更新：2026 年 12 月。使用 poteho.com 或向北京PTH国际有限公司（Poteho）下单即表示您同意本条款。建议结合物流与交付、退换货及隐私政策一并阅读。",
    "pol.terms.h1": "报价与订单",
    "pol.terms.p1": "网站上的产品展示、规格与图片仅供参考。因批发价格取决于数量、定制、包装及目标市场，故不公开标价。订单仅在双方书面确认形式发票后正式成立。",
    "pol.terms.p2": "报价有效期以报价单注明为准（未注明时通常为 30 天）。生产开始前，产品规格、材料与包装可经双方协商调整。",
    "pol.terms.h2": "起订量与付款",
    "pol.terms.p3": "起订量按产品设定，通常为 200–500 件。常用付款方式为 T/T 银行转账，一般为定金启动生产、见装运单据付尾款，或其他书面约定方式。除另有约定外，银行手续费由买方承担。",
    "pol.terms.h3": "定制与知识产权",
    "pol.terms.p4": "如您提供 LOGO、图稿或设计用于 OEM/ODM 生产，即确认您拥有合法使用权。Poteho 保留自有产品设计、图纸、图片及网站内容的所有权。为您的订单专门开发的模具在款项付清后归您所有，另有约定除外。",
    "pol.terms.h4": "合规与产品标准",
    "pol.terms.p5": "买方负责确认产品符合目的市场的法律、安全标准、标签及进口要求。我们可按要求提供材料文件并配合第三方检测。",
    "pol.terms.h5": "网站使用与责任",
    "pol.terms.p6": "您可将本网站用于合法商业用途的浏览与询盘。我们力求信息准确，但不保证所有细节零误差。在法律允许范围内，对于因使用本网站或超出合理控制的运输延误导致的间接损失，Poteho 不承担责任。",
    "pol.terms.h6": "适用法律与联系",
    "pol.terms.p7": "除书面另有约定外，本条款适用中华人民共和国法律。如有疑问，请发邮件至 info@poteho.com 或访问联系页面。",
    /* size-guide.html — zh */
    "pol.sizeguide.title": "尺码指南",
    "pol.sizeguide.intro": "合适的尺码既保证宠物安全舒适，也能减少贵店的退货。请先按下方方法测量，再对照具体产品页标注的实际尺寸下单。",
    "pol.sizeguide.h1": "测量方法",
    "pol.sizeguide.li1": "颈围：在项圈或光环所在位置绕颈部一圈，预留约两指宽度。",
    "pol.sizeguide.li2": "胸围：绕前腿后方胸部最宽处测量一圈。",
    "pol.sizeguide.li3": "背长：从颈根（非头顶）量至尾根。",
    "pol.sizeguide.li4": "头围（盲犬光环）：按产品页说明，在眼睛上方绕头部及口鼻部位测量。",
    "pol.sizeguide.li5": "体重：在平整地面称重，作为辅助参考，不建议仅凭体重选码。",
    "pol.sizeguide.h2": "狗衣与康复服",
    "pol.sizeguide.p1": "优先按背长与胸围选码，再核对颈围。若介于两个尺码之间，或属于宽胸犬种（如斗牛犬、法斗），建议选大一码。术后康复服需为绷带或敷料额外留出空间。",
    "pol.sizeguide.h3": "胸背带、辅助提拉带与盲犬光环",
    "pol.sizeguide.p2": "胸背带与提拉带按胸围和身长选择，可调织带锁紧后仍应保留两指余量。盲犬光环需准确测量头部与口鼻，确保防撞圈不遮挡眼睛和耳朵，且不易脱落。",
    "pol.sizeguide.h4": "航空包与宠物背包",
    "pol.sizeguide.p3": "请用宠物的身长加身高对比包的**内部**尺寸，而非外箱尺寸，并留足转身与趴卧空间。出行前请核对航空公司最新客舱规定；「航空适用」标签本身并不构成承运保证。",
    "pol.sizeguide.h5": "批发与定制尺码",
    "pol.sizeguide.p4": "多款狗衣与胸背带支持混码配货，方便零售商覆盖完整尺码段。需要定制尺码或自有品牌尺码表？请将尺寸与目标市场发至 info@poteho.com，我们会评估可行方案。",
    "pol.sizeguide.h6": "需要协助？",
    "pol.sizeguide.p5": "不确定如何配码？把宠物实测数据或目标客户的尺码分布发至 info@poteho.com，我们将在一个工作日内给出配码建议。",
  }
};

/* =========================================================
   Poteho — FAQ content (GEO / AI-search optimization)
   Used by js/main.js renderFAQ(): visible FAQ blocks AND
   FAQPage structured data so AI assistants (ChatGPT,
   Perplexity, Google AI Overviews) can cite the answers.
   Keys: faq.<page>N.q / faq.<page>N.a
   ========================================================= */
const FAQ = {
  en: {
    "faq.eyebrow": "FAQ",
    "faq.h2.home": "Frequently asked questions",
    "faq.h2.about": "More about Poteho",
    "faq.h2.wholesale": "Wholesale & ordering FAQ",

    "faq.home1.q": "What does Poteho make?",
    "faq.home1.a": "Poteho designs and manufactures premium pet supplies — rehabilitation gear (blind-dog halos, drop-foot braces, lift harnesses and recovery wear), carriers, beds, apparel, leashes and more — for retailers and brands worldwide.",
    "faq.home2.q": "What is your minimum order quantity (MOQ)?",
    "faq.home2.a": "MOQs are flexible and set per product, typically from 200 to 500 units for most items. Tell us your target volume and we will confirm the exact MOQ for the products you need.",
    "faq.home3.q": "Do you offer custom branding and private label (OEM/ODM)?",
    "faq.home3.a": "Yes. We provide full custom branding — logo, colors, packaging and hangtags — and both OEM and ODM development, taking your product from a sketch to a finished, shelf-ready item.",
    "faq.home4.q": "Which countries do you ship to?",
    "faq.home4.a": "We ship to 30+ countries across North America, Europe, the Middle East, Oceania and Asia, by air or sea, with full export documentation for smooth customs clearance.",
    "faq.home5.q": "Can I order samples before a bulk order?",
    "faq.home5.a": "Absolutely. We encourage a sample order first so you can check quality, materials and branding before committing to a full production run.",

    "faq.about1.q": "When was Poteho founded?",
    "faq.about1.a": "Poteho was founded in 2020 and has served retailers and brands across 30+ countries since.",
    "faq.about2.q": "Are you a manufacturer or a trading company?",
    "faq.about2.a": "We are a pet products manufacturer with our own production and an in-house QC team that checks every item piece by piece before shipment.",
    "faq.about3.q": "What quality control do you have?",
    "faq.about3.a": "Every product passes piece-by-piece inspection by our QC team, and we support third-party inspections and relevant certifications on request.",
    "faq.about4.q": "Where is Poteho located?",
    "faq.about4.a": "Our team is based in Beijing, China, and we ship worldwide through major sea and air ports.",
    "faq.about5.q": "Can you develop a custom product for my brand?",
    "faq.about5.a": "Yes. From a sketch or an idea, our team handles structure, materials, sampling and packaging — taking your product from concept to container.",

    "faq.wholesale1.q": "How do I request a wholesale quote?",
    "faq.wholesale1.a": "Use the contact form or email info@poteho.com with the products, quantities and target market you have in mind. We reply with a tailored quote within one business day.",
    "faq.wholesale2.q": "Do you support OEM, ODM and private label?",
    "faq.wholesale2.a": "Yes — logo, colors, materials, packaging and hangtags can all be customized, and we develop new products from your ideas (ODM) or your specifications (OEM).",
    "faq.wholesale3.q": "What are your typical lead times?",
    "faq.wholesale3.a": "Sampling usually takes 7–14 days, and bulk production about 25–40 days depending on order size and customization. We confirm exact timelines with every quote.",
    "faq.wholesale4.q": "What shipping terms and Incoterms do you offer?",
    "faq.wholesale4.a": "We ship by air or sea and support common Incoterms including EXW, FOB, CIF and DDP, with full export documentation for smooth customs clearance.",
    "faq.wholesale5.q": "What payment methods do you accept?",
    "faq.wholesale5.a": "We commonly work with T/T (bank transfer) and can discuss terms such as a deposit plus balance against shipping documents, depending on the order.",
    "faq.wholesale6.q": "Do you provide product certificates and testing?",
    "faq.wholesale6.a": "Yes. We can supply material and safety documentation and arrange third-party testing (such as SGS) to meet your market's requirements."
  },

  zh: {
    "faq.eyebrow": "常见问题",
    "faq.h2.home": "常见问题",
    "faq.h2.about": "更多关于 Poteho",
    "faq.h2.wholesale": "批发与下单常见问题",

    "faq.home1.q": "Poteho 生产哪些产品？",
    "faq.home1.a": "Poteho 设计并生产优质宠物用品——外出包、宠物床、衣服、牵引绳、喂食用品等——面向全球零售商与品牌。",
    "faq.home2.q": "起订量（MOQ）是多少？",
    "faq.home2.a": "起订量按产品灵活设定，多数产品为 200–500 件。请告知您的目标数量，我们会确认具体产品的起订量。",
    "faq.home3.q": "是否支持品牌定制与贴牌（OEM/ODM）？",
    "faq.home3.a": "支持。我们提供完整的品牌定制——logo、配色、包装与吊牌——以及 OEM / ODM 开发，从草图到可直接上架的成品。",
    "faq.home4.q": "你们发货到哪些国家？",
    "faq.home4.a": "我们出口 30 多个国家，覆盖北美、欧洲、中东、大洋洲与亚洲，支持空运与海运，单证齐全。",
    "faq.home5.q": "大货之前可以先拿样品吗？",
    "faq.home5.a": "当然。我们建议先下样品单，确认品质、材料与定制效果后再下大货订单。",

    "faq.about1.q": "Poteho 成立于哪一年？",
    "faq.about1.a": "Poteho 创立于 2020 年，迄今已服务 30 多个国家的零售商与品牌。",
    "faq.about2.q": "你们是工厂还是贸易公司？",
    "faq.about2.a": "我们是宠物用品生产制造商，拥有自有产线与专属质检团队，每件产品出厂前逐件检查。",
    "faq.about3.q": "你们有哪些品质管控？",
    "faq.about3.a": "每件产品均由质检团队逐件检验，并可根据需求安排第三方验货及相关认证。",
    "faq.about4.q": "Poteho 位于哪里？",
    "faq.about4.a": "团队位于中国北京，通过主要海运与空运港口向全球发货。",
    "faq.about5.q": "能否为我的品牌开发定制产品？",
    "faq.about5.a": "可以。从草图或想法出发，我们的团队负责结构、材料、打样与包装，把您的产品从概念送到集装箱。",

    "faq.wholesale1.q": "如何获取批发报价？",
    "faq.wholesale1.a": "填写联系表单或发邮件至 info@poteho.com，说明产品、数量与目标市场，我们会在一个工作日内给出专属报价。",
    "faq.wholesale2.q": "是否支持 OEM、ODM 与贴牌？",
    "faq.wholesale2.a": "支持——logo、配色、材料、包装与吊牌均可定制，并可根据您的创意（ODM）或规格（OEM）开发新品。",
    "faq.wholesale3.q": "生产周期大概多久？",
    "faq.wholesale3.a": "打样通常 7–14 天，大货生产约 25–40 天，视订单量与定制程度而定。具体交期会在报价时确认。",
    "faq.wholesale4.q": "提供哪些运输条款与 Incoterms？",
    "faq.wholesale4.a": "支持空运与海运，提供 EXW、FOB、CIF、DDP 等常见贸易条款，单证齐全，清关顺畅。",
    "faq.wholesale5.q": "接受哪些付款方式？",
    "faq.wholesale5.a": "常用 T/T（电汇），可根据订单协商定金＋见单尾款等付款方式。",
    "faq.wholesale6.q": "能否提供产品认证与检测？",
    "faq.wholesale6.a": "可以。我们可提供材料与安全说明，并安排第三方检测（如 SGS）以满足目标市场要求。"
  }
};

/* ---------- Runtime helpers (shared with main.js) ---------- */
function i18nGetLang() {
  // lang-router.js is the single source of truth (loaded in <head>).
  // Fall back to a direct read so i18n still works if the router is absent.
  if (typeof window.PT_getLang === "function") return window.PT_getLang();
  const saved = localStorage.getItem("poteho-lang");
  return I18N_LANGS.includes(saved) ? saved : "en";
}
function i18nSetLang(lang) {
  if (typeof window.PT_setLang === "function") window.PT_setLang(lang);
  else localStorage.setItem("poteho-lang", lang);
}
/* Suffix for product detail URLs: EN has no suffix, ZH uses .zh */
function langUrlSuffix() {
  const l = i18nGetLang();
  return l === "en" ? "" : "." + l;
}
function t(key) {
  const lang = i18nGetLang();
  return (I18N[lang] && I18N[lang][key])
      || I18N.en[key]
      || (FAQ[lang] && FAQ[lang][key])
      || (FAQ.en && FAQ.en[key])
      || key;
}
/* Translate a data field that may be {en,zh} or a plain string */
function tf(field) {
  if (field && typeof field === "object") {
    const lang = i18nGetLang();
    return field[lang] || field.en || "";
  }
  return field || "";
}

function i18nApply() {
  const lang = i18nGetLang();
  document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });

  // Language switcher state
  document.querySelectorAll("#langSwitch button").forEach(b => {
    b.classList.toggle("on", b.dataset.lang === lang);
  });
}

function i18nInitSwitcher() {
  const box = document.getElementById("langSwitch");
  if (!box || box.dataset.ready) return;
  box.dataset.ready = "1";
  box.innerHTML = I18N_LANGS.map(l =>
    `<button type="button" data-lang="${l}" title="${I18N_LABELS[l]}">${I18N_LABELS[l]}</button>`
  ).join("");
  box.addEventListener("click", e => {
    const btn = e.target.closest("button[data-lang]");
    if (!btn) return;
    i18nSetLang(btn.dataset.lang);
    i18nApply();
    // Re-render so every product card link now points at the right
    // language URL; the choice persists across all pages via localStorage.
    if (typeof renderAll === "function") renderAll();
  });
  i18nApply();
}

/* ---------- GA4 conversion tracking for inquiry forms ----------
   Called after a Netlify form is successfully submitted (both the SPA
   pages via main.js and the static product pages via static-chrome.js).
   Sends the recommended `generate_lead` event to GA4, tagged with which
   form was used (lead = product inquiry, contact = contact page).
   Guarded so nothing throws if GA4 hasn't loaded or is blocked. */
if (typeof window !== "undefined") {
  window.PT_trackLead = function (formName) {
    try {
      var name = formName || "lead";
      var payload = { form_name: name, page_path: window.location && window.location.pathname };
      if (typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", payload);
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({ event: "generate_lead" });
      }
    } catch (e) {
      /* tracking must never break a successful form submission */
    }
  };
}
