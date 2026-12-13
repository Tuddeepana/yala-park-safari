# Yala Park Safari: technical SEO, international markets and booking audit

Audit observations: **13 December 2026, Asia/Colombo**. Report completed: **14 December 2026**. Website: [yalaparksafari.com](https://yalaparksafari.com/). Repository baseline: `1cc7a3a` (`2026-11-29`, subject `last`).

**Scope: audit and report only. No application code, prices, business information, deployment settings or tracking configuration was changed.** The working tree was clean at the start. `AGENTS.md` was read; published history must remain intact because of Lovable synchronization.

## A. Executive summary

The website has a useful foundation: 17 working public pages, server-rendered information, distinct metadata, package and pickup landing pages, crawlable internal links and a working WhatsApp enquiry mechanism. The highest-value work is to make its canonical signals and booking promises reliable before expanding content.

The five highest-impact findings are:

1. **Production redirects to `www`, but all 17 page canonicals and the sitemap name non-`www`.** A live `308` redirects `https://yalaparksafari.com/` to `https://www.yalaparksafari.com/`; the destination declares the redirecting address canonical. This is a verified conflict, not evidence of deindexing. Align hosting redirects, configuration, metadata, sitemap and entity URLs. Prefer retaining the currently served `www` host unless Search Console and hosting evidence support another choice. See F01.
2. **The calculator can change or misrepresent the selected trip.** Its initial server HTML quotes a full-day package at LKR 32,000 for two guests; hydration changes it to the seven-hour package at LKR 18,640. Selecting Standard 5h from Shared switches to Extended 7h. Selecting eight shared guests, then a private trip, retains eight guests in the quote for a six-person jeep. These were reproduced in production without sending an enquiry. See F02–F04.
3. **Cost and booking promises need correction.** Private “All-Inclusive” means jeep plus meals, with tickets extra; “Instant confirmation” opens a WhatsApp enquiry requiring availability confirmation. Shared full-day packages and meal add-ons are advertised but cannot be selected as such in the calculator. Undated ticket/FX estimates and future-year claims increase uncertainty about the real payable total. See F05–F09.
4. **International visitors lack verifiable operator identity and booking policies.** WhatsApp is configured, but phone/email, precise business address, licence field and review-profile links are empty. No cancellation/refund/privacy/booking-terms content was found. Empty fields do not establish that the business lacks a licence or genuine reviews; owner evidence is required. See F10–F12.
5. **There is no observed measurement chain from organic visitor to confirmed booking.** No analytics or conversion instrumentation was found in application source or the observed homepage network activity. Private account data was unavailable. A WhatsApp click cannot establish that a message was sent, an enquiry qualified or a booking confirmed. Establish these separately before choosing countries or judging SEO success. See F13 and section H.

**No P0 blocker was verified.** Pages were accessible and index-permitting in the audited responses. The provisional market order is **UK, Australia, India, Germany, France**: an operational testing order combining current tourism evidence and language effort, not a claim about these countries' Yala search volumes or profitability.

## Evidence standards and baseline

Evidence labels used throughout:

- **S — verified source:** repository files at the baseline above.
- **H — verified HTTP:** direct production GET responses and headers, with redirects recorded.
- **R — verified rendered:** an isolated headless Chrome session, 390 × 844 CSS pixels, with JavaScript enabled.
- **O — owner/account dependency:** information requiring the operator, Search Console, analytics, hosting dashboard or booking records.
- **U — unverified:** a concern or opportunity requiring further evidence; not a confirmed failure.

Search Console, GA4, Google Business Profile management, CRM, booking ledgers, server logs, CrUX and private keyword tools were not connected or supplied. **There are no verified Search Console or analytics findings in this report.** A Google verification meta tag exists at `src/routes/__root.tsx:83`; that does not prove property access, successful verification or indexing.

### Architecture and deployment

| Layer | Verified implementation and implication |
|---|---|
| Framework | `package.json` declares TanStack Start/Router, React 19, TypeScript and Vite 8; this is not a generic client-only React SPA. |
| Routes | File-based routes under `src/routes`; conventions documented in `src/routes/README.md:3`. Generated tree is `src/routeTree.gen.ts`; no route migration is warranted. |
| Root shell | `src/routes/__root.tsx:76` supplies defaults; `HeadContent`, `Scripts`, `<html lang="en">` and `<Outlet />` preserve nested rendering. |
| SEO | `src/lib/seo.ts:31` creates title, description, canonical, OG/Twitter, robots and JSON-LD. Content routes call `contentPageHead` at `src/data/pages/index.ts:29`. |
| Content | `src/data/pages/registry.ts:18` lists 17 indexable pages. Four content modules provide the 16 non-homepage objects. Homepage uses `src/data/content.ts` and `src/data/safaris.ts`. |
| Rendering | Content pages use `ContentPage.tsx`; readable body, breadcrumbs, tables, related links and FAQ answers are present in fetched HTML. Homepage also sends important content and links before hydration. |
| Booking | Home holds a broad safari category; `BookingForm.tsx` holds variant/vehicle/meal/currency/date/guest state. Submission uses `window.open(wa.me...)`, with a copy-preview fallback if no valid number. There is no observed availability service, payment processor or booking-confirmation backend. |
| Deployment | `vite.config.ts:8` uses Lovable's TanStack configuration with a custom SSR entry. Its comments describe a default Cloudflare target. Existing ignored `.output/nitro.json` records a Cloudflare-module build dated 29 November. **Live responses identify the delivery server as Vercel.** No tracked Vercel configuration was found. Confirm the actual deployment pipeline with the owner; ignored build output is not proof of production configuration. |
| Errors | `src/server.ts:23` preserves/normalizes catastrophic SSR failures to HTTP 500; `src/start.ts:5` also returns 500 for unexpected exceptions. The root has a not-found component. Live 404 behavior was tested; live 500 behavior was not induced. |

### Checks actually completed

- Read relevant routes, SEO helpers, content, schema, booking, layout, media, server/error files, public support files and tests. No existing local edits were overwritten.
- `npm.cmd test`: **1 test file, 2 tests passed**. These check registered route matching and sitemap inclusion (`src/test/app-routing.test.tsx:13`). They do not render production pages or validate calculator behavior, HTTP responses or schema eligibility.
- Direct HTTP coverage: all 17 intended public routes, robots, sitemap, `llms.txt`, `humans.txt`, a unique missing URL, protocol/host/slash/UTM variants.
- Parsed fetched HTML with JSDOM, without executing scripts: **17 unique titles, 17 unique descriptions, one canonical and one H1 per intended page, 81 JSON-LD blocks successfully parsed**. No missing `alt` attribute was found on those pages' image elements. This establishes syntax/presence, not factual accuracy, visual accessibility or Google eligibility.
- Browser check: homepage metadata after hydration, mobile navigation, initial layout, package changes, shared guest options and resource requests. No JavaScript exceptions or failed requests were recorded during that session. Lazy images below the viewport that had not loaded were not classified as broken.
- General web-search research and specific competitor/official pages, dated below. No bookings, WhatsApp messages, review requests or external business-profile edits were made.

The browsing service could not initially retrieve the website, and sandboxed curl could not connect. Direct authorized network requests subsequently succeeded. The initial failures were tool/access limitations, **not evidence that the website was down**.

## B. Existing strengths to preserve

1. **SSR works for important information.** All intended pages expose their main content, internal links and metadata in initial HTML. Preserve TanStack Start and its server entry; no verified issue justifies a framework migration.
2. **Metadata is already page-specific.** Runtime output correctly resolves root defaults to one page title/description. Do not report duplicate tags merely because defaults and overrides coexist in source.
3. **Crawl discovery is established.** The 17-route registry and sitemap agree on coverage. Shared header/footer, breadcrumbs and related/contextual links provide discovery paths. No registered page was an orphan in this graph.
4. **There is genuine intent coverage.** Package comparison, full/half-day/shared choices, prices, planning, wildlife and five pickup areas already have dedicated pages.
5. **Price basis is often explicit.** Private rates are generally described per jeep for up to six; shared prices per seat. The price guide already distinguishes jeep and entrance charges and provides group examples. Improve consistency rather than replacing this useful structure.
6. **Accessibility/performance foundations exist.** One H1 per page, structured sections, labelled booking inputs/errors, a skip link, breadcrumb navigation, responsive layout, explicit hero dimensions/priority and lazy below-fold imagery are present.
7. **Fabricated social proof is withheld.** Demo mode is false. Sample reviews and guest photos are filtered out in `src/routes/index.tsx:47` and `:380`; `seo-schemas.ts:11` deliberately avoids invented review ratings. Keep these protections.
8. **Entity identity is centralized.** Schemas reference a shared `#business` identifier. Update this coherently when aligning the host and confirming owner facts.
9. **A missing page returns a real 404.** Preserve this behavior and the HTTP 500 handling. Do not redirect all invalid URLs to the homepage.

## C. International market research and country priorities

### Method and confidence

This is a **provisional shortlist**. No country/query performance, actual enquiry quality, booking value or close rate was available. Tourism arrivals indicate an addressable travel audience; they do not establish how many people search for Yala safaris or book directly.

The current official all-country series located on SLTDA's [tourist-arrivals index](https://www.sltda.gov.lk/en/tourist-arrivals-from-all-countries) covers **January–November 2026**. Figures below come from the linked [country table, pages 1, 2, 3 and 6](https://www.sltda.gov.lk/storage/common_media/All_Countries-Jan-Nov%20-2026.pdf). They are national arrivals, not safari customers. The PDF's “Rank” column numbers alphabetic rows; those numbers are not market-size rankings. Weekly and monthly SLTDA publications can differ in period/revision; this report uses one series consistently rather than combining conflicting totals.

The prioritization weighs observed national audience, fit with existing English content/WhatsApp operation, maintenance effort and opportunities to remove booking uncertainty. These are analyst judgments. Destination itinerary interests, English ability and willingness to book via WhatsApp must be tested rather than assumed for every visitor from a country.

| Proposed order | Country / official Jan–Nov arrivals | Evidence and seasonality context | Language / offer action | Confidence in commercial priority |
|---|---|---|---|---|
| 1 | UK — **188,039** | Material national audience; January/February and July/August stand above adjacent months in this series. English transactional/planning results are observable, without UK-localized position data. | Improve the existing English site first: total group cost, payment currency, pickup and confirmation process. Test family/couple enquiries and planning lead time; offer GBP references only if useful and maintained. | **Medium**, provisional; no UK conversion data. |
| 2 | Australia — **105,617** | National audience is comparatively steady across the reported months; offers an English-first testing market. Arrival evidence does not isolate leisure or wildlife travel. | Use the same English pages, clear Sri Lanka time and response expectations; test private family trips and itinerary transfers. AUD is optional, not a separate regional page. | **Medium**, provisional; lower language implementation effort is part of this ordering. |
| 3 | India — **567,721** | Largest of these five national audiences; October/November are strong in this series. That scale alone does not establish direct Yala booking demand. | Start with English. Verify nationality-based DWC rules before quoting SAARC discounts; clarify children, family totals and acceptable currencies. Measure margins and qualified requests before expanding languages. | **Medium-low** for Yala demand; meaningful test candidate. |
| 4 | Germany — **117,785** | National audience plus observable German Yala booking pages. February is stronger than June in the reported arrivals. German search results establish competing content, not German search volume. | Research `Yala Safari buchen`, `Yala Safari Kosten`, private/shared distinctions. Native-reviewed German package, price, pickup and policy content only after evidence and German enquiry support are available. | **Medium-low**; language/service dependency. |
| 5 | France — **91,609** | National audience plus observable French Yala product pages. February and July/August are notable within the reported series. | Research `safari Yala prix`, `safari Yala privé`, and Mirissa transfers. Test French support and native-reviewed equivalents after English booking accuracy is fixed. | **Medium-low**; language/service dependency. |

China (**136,285**) and Russia (**109,741**) also appear in the same current official series and should not be dismissed as small markets. They remain watch-list markets here because Mandarin/Russian service capacity and enquiry evidence are unknown. This is an operational sequencing decision, not proof of low safari demand. US, Dutch and other markets may move into the shortlist when actual performance becomes available.

**Validation rule:** export country × landing page × device data and reconcile it with qualified enquiries, confirmed bookings and contribution margin. Reorder countries using that evidence. Record nationality separately from current visitor location: an overseas traveler may enquire from Sri Lanka and appear as Sri Lankan traffic in analytics. Do not infer nationality from IP address.

### Search research: observable intent, not invented keyword metrics

Method: web-search discovery on the audit date, followed by specific page examination. English searches included `Yala safari private shared jeep prices` and `Yala safari from Mirissa best time visit Yala`; German and French probes included `Yala Safari buchen privat Preise deutsch` and `safari Yala privé prix français`. Supplier/platform searches were also used to locate representative products. **The tool did not expose or fix a Google search location, device SERP or personalization state.** Results are discovery evidence, not UK/Australia/India/Germany/France rank checks. No keyword volume, difficulty, exact position or traffic estimate is claimed.

| Intent | Representative query cluster | What the research indicates | Implication |
|---|---|---|---|
| Transactional comparison | yala safari tours, yala safari packages, private yala safari | Local operators and booking platforms both publish competing product choices. | Compare actual inclusions and total cost; use first-hand operator evidence. |
| Price | yala safari price, yala jeep cost, entrance ticket included | Competitor pages repeatedly separate per-jeep rates, per-person rates and tickets. | Own the cost explanation on the existing price page; keep summaries synchronized. |
| Shared booking | shared yala safari, solo traveller yala safari | Group matching/minimum departures and per-person inclusions matter. | Publish availability process and what happens if a departure cannot be filled. |
| Pickup | yala safari from mirissa, tissamaharama safari, kataragama yala safari | Travel-route questions mix transport planning with commercial intent. | Quote transfer plus jeep plus tickets separately; preserve a clear pickup context in the enquiry. |
| Planning | best time to visit yala, morning or afternoon safari, yala closure | Planning guides compete with operator content; park access can change. | Cite dated operational sources and route planning users to a suitable package. |
| Wildlife | leopard safari sri lanka, yala photography safari | Wildlife interest supports longer/private products but does not justify guarantees. | Explain realistic sightings, respectful viewing, guide expertise and actual photography facilities. |

### Competitors examined

These are representative competitors, not a measured ranking of the market. Published statements are the competitors' own claims and were not independently validated. Prices are not normalized across guest counts, dates, taxes and inclusions, so they cannot prove this operator is cheaper.

| Competitor / category | Specific page examined | Observable approach | Practical lesson |
|---|---|---|---|
| Yala Safari LK — local safari seller | [Safari packages](https://yalasafarilk.com/safari-packages/) | Separates private group and shared per-person pricing; states entrance/taxes included. Publishes a minimum shared group and a contingency deadline. | Explicitly describe shared departure conditions and total-price scope. Do not copy its minimum or refund promise. |
| Leopard Yala Safari — local operator | [What a jeep actually costs](https://www.leopardyalasafari.com/journal/what-a-jeep-actually-costs/) | Explains two price components and when sharing stops saving money; links a review profile. | Use verified group examples and genuine review links, with clear price basis. |
| Ceylon Yala — local operator | [Safari prices](https://ceylonyala.com/safari-prices/) | Distinguishes jeep cost from permits, asks for ages/nationality, and confirms shared matching and complete rates on enquiry. | Collect the minimum facts needed to issue an accurate quote and explain availability uncertainty. |
| Viator — large booking platform; listing supplied by Ajith Safari Jeep Tours | [Half/full-day vehicle safari, product 86951P2](https://www.viator.com/tours/Yala-National-Park/Private-Tour-Yala-National-Park-Safari/d24382-86951P2) | Product page includes pickup, traveler constraints, reviews/photos and a cancellation deadline. Some extracted inclusion text needs reading in its actual UI. | Compete through clear operational details and owner-approved terms. Do not import platform reviews, policies or confirmation language as this site's own. |

German equivalents were observable on [Yala Sri Lanka's booking page](https://www.yalasrilanka.lk/yala-safari-ride/de); French offers on [Civitatis' Yala product](https://www.civitatis.com/fr/ella/safari-parc-yala). They show language-market competition, not verified guide-language provision for this business or demand volume.

### Multilingual decision

**No missing-hreflang defect exists on the present English-only site.** Keep one useful English experience for the UK, Australia, India and other English-reading travelers. Avoid near-identical country pages and automatic country/IP redirects.

If private data supports it, pilot a maintained German set, then consider French: package comparison, selected package, prices, relevant pickup, contact and policies. Translate the enquiry explanation and confirmation process as well as marketing copy. Disclose the actual language of guides and the reservation desk; a translated page does not imply a German/French-speaking guide.

Use distinct crawlable URLs, self-canonicals for real translated pages, reciprocal/self-referencing `hreflang` for equivalent pages and user-controlled language links. Add `x-default` only where it has a real default/selector purpose. Do not canonicalize translated main content to English. Follow [Google's multilingual guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) and [localized-page requirements](https://developers.google.com/search/docs/specialty/international/localized-versions).

## D. Route inventory and keyword-to-page map

All paths below returned **200 on `https://www.yalaparksafari.com`** in the audit. All appear in the registry and sitemap, allow indexing in their HTML, have one H1 and have source-defined unique metadata. Their canonicals currently use the non-`www` host; F01 applies to every row. HTTP accessibility/index permission is not proof that Google has indexed a page.

Schema key: **B** TravelAgency business; **W** WebPage; **C** BreadcrumbList; **F** FAQPage; **T** TouristTrip; **S** WebSite. Parsing was successful; semantic/rich-result validation remains separate.

| Route | Content source / current title | Primary query assignment | Schema | Booking action and page-specific task |
|---|---|---|---|---|
| `/` | `src/routes/index.tsx:31` — Yala Safari Tours & Jeep Safaris in Sri Lanka \| Yala Park Safari | Brand + local Yala safari operator; broad safari overview | B W C F S + 3T | Interactive calculator and WhatsApp buttons. Correct defaults/promises; keep summary links to the comparison and price pages. |
| `/yala-safari-tours` | `pages/tours.ts:4` — Yala Safari Packages – Full-Day, Half-Day & Shared Jeeps | yala safari packages, compare private and shared tours | B W C F + 3T | General WhatsApp or home calculator. Make inclusions and shared departures comparable. |
| `/yala-safari-tours/full-day` | `pages/tours.ts:123` — Full-Day Yala Safari – 13.5 Hr Private Jeep Tour | full day yala safari, private full day jeep | B W C F T | Content CTA; home quote does not preserve intended variant. Distinguish pickup-to-drop-off from time driving inside the park. |
| `/yala-safari-tours/half-day` | `pages/tours.ts:213` — Half-Day Yala Safari – Morning & Afternoon Private Jeep | half day yala safari, morning/afternoon private jeep, 5h vs 7h | B W C F T | Content CTA; add deliberate variant/session continuity. Correct the “5-hour afternoon” label versus 14:00–18:30. |
| `/yala-safari-tours/shared` | `pages/tours.ts:311` — Shared Yala Safari – Join a Group Jeep from Rs. 8,000 | shared yala safari, solo traveler group seats | B W C F T | General page-aware enquiry; calculator only offers shared 7h. Resolve full-day and optional meal path; explain matching. |
| `/yala-safari-price` | `pages/park-and-planning.ts:153` — Yala Safari Price 2027 – Jeep Hire & Park Entry Fees | yala safari price/cost, jeep versus ticket, total group cost | B W C F + 3T | WhatsApp/home quote. Make this the authoritative price explanation and date/source each estimate. |
| `/yala-national-park` | `pages/park-and-planning.ts:4` — Yala National Park Sri Lanka: Complete Visitor Guide (2027) | yala national park visitor guide, gates, rules and permits | B W C F | General enquiry and links to tours. Verify gate/block claims and current access; identify business as independent. |
| `/best-time-to-visit-yala` | `pages/park-and-planning.ts:460` — Best Time to Visit Yala National Park (Month by Month) | best time/month to visit yala, closures, morning vs afternoon | B W C F | Conditions enquiry. Add dated official closure check and seasonal uncertainty. |
| `/leopard-safari-sri-lanka` | `pages/park-and-planning.ts:343` — Leopard Safari Sri Lanka – Best Chances in Yala Block 1 | leopard safari sri lanka, ethical leopard photography | B W C F | General/page-aware enquiry; intended full-day choice unused. Add genuine guide observations and cite wildlife claims. |
| `/yala-safari-pickup` | `pages/pickup.ts:4` — Yala Safari Hotel Pickup Locations & Transfers | yala safari pickup, transfer areas | B W C F | General enquiry. Define free/paid boundaries and link to detailed departure areas. |
| `/yala-safari-pickup/tissamaharama` | `pages/pickup.ts:102` — Tissamaharama Safari – Free Hotel Pickup to Yala | tissamaharama safari, kirinda yala hotel pickup | B W C F | Page-aware enquiry/home quote. Confirm hotel coverage and pickup windows with dispatch. |
| `/yala-safari-pickup/kataragama` | `pages/pickup.ts:194` — Yala Safari from Kataragama – Pickup & Jeep Tours | kataragama yala safari, katagamuwa pickup | B W C F | General quote. Resolve free versus low-cost wording and gate/block description. |
| `/yala-safari-pickup/mirissa` | `pages/pickup.ts:284` — Mirissa to Yala National Park – Safari Day Trip | mirissa to yala safari, weligama day trip | B W C F | Page-aware enquiry; home form loses transfer context. Give combined quote scope and realistic travel-time range. |
| `/yala-safari-pickup/udawalawe` | `pages/pickup.ts:381` — Udawalawe to Yala – Transfer & Safari Combo | udawalawe to yala transfer/safari, two-park itinerary | B W C F | General quote. Verify endpoint distances; remove guaranteed-elephant wording. |
| `/yala-safari-pickup/south-coast` | `pages/pickup.ts:470` — Yala Safari from Bentota, Tangalle & South Coast | yala safari from tangalle, bentota, galle, ahungalla | B W C F | General quote. Preserve departure town, clarify paid transport and return time. |
| `/about` | `pages/company.ts:5` — About Yala Park Safari – Local Tissamaharama Operator | Brand/operator identity, real guide and fleet evidence | B W C F | General enquiry. Add verified people, ownership, original fleet evidence and credentials if held. |
| `/contact` | `pages/company.ts:70` — Contact Yala Park Safari – WhatsApp Booking & Location | Brand contact, WhatsApp, base location | B W C F | General enquiry/home quote. Display usable verified contact details and desk hours. |

`pages/...` in this table means `src/data/pages/...`. Source line references elsewhere use full repository-relative paths.

### Cannibalization and content gaps

- **Potential overlap, not verified search cannibalization:** the homepage H1 (“Yala Safari Tours in Sri Lanka”) and tours hub H1 (“Yala Safari Tours & Jeep Safari Packages in Sri Lanka”) target similar broad searches. Give the homepage a brand/operator role and the hub a comparison role. Use query × page data before considering consolidation; both currently serve distinct user tasks.
- Price information necessarily repeats on home, tours, package and pickup pages. Preserve short summaries, generate them from shared offer data and link to `/yala-safari-price` for complete costs. Do not create competing annual price URLs merely to target 2027.
- The south-coast page overlaps Mirissa at a regional level. Make Mirissa the detailed Mirissa/Weligama owner and the coast hub the owner of its other listed towns. Split a town only when distinct logistics and real enquiry demand justify a maintained page.
- Private safaris are already covered by full/half-day pages and the comparison hub. There is no demonstrated need for a near-duplicate `/private-yala-safari` page.
- Existing gaps worth filling first: cancellation/refund/booking terms/privacy; dated ticket methodology; shared departure contingency; verified identity/guide biographies; children/accessibility/vehicle suitability; contextual quote continuation. These improve existing users' decisions.
- Conditional expansions: Ella pickup if genuinely offered and supported by demand; birding or photography details based on real guide expertise. Initially add sections to planning/wildlife pages. Do not manufacture tour products or thin wildlife/country pages.

## Technical production findings

### HTTP, crawlability and canonical matrix

Observed with GET, following redirects but retaining every response header:

| Request | Observed chain / final behavior |
|---|---|
| `https://yalaparksafari.com/` | **308** → `https://www.yalaparksafari.com/` → **200**. Destination canonical is `https://yalaparksafari.com/`. |
| `https://www.yalaparksafari.com/` | **200**, HTML, index/follow; one title, description, canonical and H1. |
| `http://yalaparksafari.com/` | **308** to HTTPS non-`www`, then **308** to HTTPS `www`, then **200**. |
| `http://www.yalaparksafari.com/` | **308** to HTTPS `www`, then **200**. |
| `https://www.yalaparksafari.com/yala-safari-price/` | **307** → `/yala-safari-price` → **200**. A permanent redirect would express a permanent slash convention more clearly. |
| `https://www.yalaparksafari.com/yala-safari-price?utm_source=seo_audit` | **200**; content unchanged; canonical omits the UTM parameter but retains the conflicting non-`www` host. |
| `https://www.yalaparksafari.com/seo-audit-missing-20261213` | **404**, visible not-found page, no canonical. No soft-404 was found in this sample. |
| `https://www.yalaparksafari.com/robots.txt` | **200**, `text/plain`; permits crawling, advertises non-`www` sitemap. |
| `https://www.yalaparksafari.com/sitemap.xml` | **200**, `application/xml`; 17 page locations, all non-`www`, all `lastmod=2026-11-29`. |
| `https://www.yalaparksafari.com/llms.txt` and `/humans.txt` | Both **200**, plain text; `llms.txt` repeats package/2027 claims; `humans.txt` still says Cloudflare and 16 October update. |

No `X-Robots-Tag: noindex` was present in the captured responses. All intended HTML pages declare `index, follow` with generous snippet/image/video allowances. `siteConfig.demoMode=false` is also verified in source. No robots rule blocks CSS, JS or page content. Google's crawler ignores `crawl-delay`; its presence at `public/robots.txt:6` is harmless but not a crawl-speed control. See [Google's robots specification](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec).

The two HTTP-origin curl runs reported a TLS close-notify warning after receiving final 200 content and a recorded redirect chain. This is a client transport warning, not evidence of an HTTP server error.

Canonical guidance treats redirects, canonicals and sitemap inclusion as signals; conflicting choices should be resolved. A canonical is a preference, not proof of Google's selected URL. Follow [Google's canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Check both host variants in Search Console before changing the preferred host.

### Sitemap, internal links and metadata

- **Coverage is complete for the 17 intended routes.** The issue is canonical-host consistency, not a missing sitemap. Its page entries should resolve directly to indexable, canonical 200 URLs after F01.
- All common `lastmod` dates agree with the content objects and the last repository commit date. **No false lastmod date was proved.** However, static XML is maintained separately from the content registry, and current tests only check that expected strings are included. Add exact coverage, no-duplicate, URL-shape and date-governance checks. Do not advance every date on deployment. Google ignores sitemap priority/changefreq and expects significant-update dates: [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- Same-page fragment targets and internal route destinations in the fetched page graph were checked. No unknown internal page destination or broken same-page fragment was found. Header/footer links keep every registered page discoverable. This is not an exhaustive historic URL/backlink audit or a check of every external link.
- Breadcrumbs exist in both visible HTML and JSON-LD; no missing-breadcrumb recommendation is needed.
- All fetched page titles and descriptions are distinct. Some descriptions are verbose; shorten for clarity where the key qualification is buried. There is no universal character count that guarantees a search snippet. Google may choose different title/snippet text; see [title-link guidance](https://developers.google.com/search/docs/appearance/title-link).
- Schema/share URLs and root hardcoded OG fields also need host alignment; changing only the canonical link leaves contradictory identity signals. `og:locale=en_US` is not a Google country-targeting mechanism. Geo meta tags are not a substitute for market strategy; [Google ignores locational meta tags](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).

### Structured data: syntax, facts and eligibility

**Syntax:** all 81 JSON-LD blocks from the 17 pages parsed as JSON. The business, page, breadcrumb, FAQ and offer data are emitted server-side. This is not a completed Schema.org vocabulary validation or Google Rich Results Test.

**Identity and facts:** TravelAgency is a plausible type for the stated business. However, `src/data/seo-schemas.ts:42` hardcodes coordinates, `:55` a price range and `:57` operating hours. These are not evidence that the specific business occupies that point or accepts bookings during those hours. Address locality still has an owner-confirmation TODO. Confirm actual identity before enriching it; do not invent a street address, credentials, profiles or reviews. A private service-area address need not be published merely to satisfy a template.

**Offers:** private starting prices in schema match the listed base jeep prices; LKR 8,000 shared matches a visible seat-only choice. Those offers are not automatically wrong because other variants exist. But one shared offer does not describe the EUR ticket-inclusive/full-day variants, and `InStock` is unconditional despite manual availability confirmation. Add accurate variant/inclusion/availability semantics after the owner approves the product matrix. Do not claim date-specific availability that the system does not establish.

**Google features:** retain useful breadcrumbs and factual business/site identity. `TouristTrip` has no dedicated safari rich-result feature in [Google's supported structured-data gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery); valid Schema.org markup does not guarantee a tour-price card. Do not reclassify tours as Events or add Product/review markup solely to seek stars.

As of this audit, Google's [documentation changelog](https://developers.google.com/search/updates) states that **FAQ rich results stopped appearing from 7 May 2026** and the documentation was subsequently removed. Keep helpful visible FAQs; existing FAQPage markup is optional maintenance, not a promised enhancement. The older “government/health only” explanation is no longer the current opportunity assessment.

Run the Schema.org validator for vocabulary and the Rich Results Test for supported Google features after factual corrections. Verify visible-content agreement and Search Console enhancement reports separately. JSON parsing alone cannot establish either. See [structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

### Performance, images and mobile usability

**Observed lab/browser evidence, not field data:** a single unthrottled headless Chrome mobile-viewport session recorded navigation response start at about 522 ms and load completion at about 3.69 seconds. These are machine/session-specific diagnostics, not Lighthouse scores or a Core Web Vitals pass. The public HTTP requests also varied in duration; they are not a geographic performance study.

That browser recorded approximately **191,934 encoded bytes** for the main JS entry and **5,179 bytes** for the route preload; CSS was **14,855 bytes**. Homepage HTML was **92,745 downloaded bytes** in curl. The hero WebP is **110,984 bytes**, 1280 × 853. These are measured resources, not assumed unused-code totals. The visible route/content imports and shared UI deserve profiling before removing code.

Source and HTML already use WebP, priority/eager hero loading, dimensions and below-fold lazy loading. **No `srcset` was present on the audited images.** One used trail photo is 357,948 source bytes (`src/assets/yala-national-park-4x4-safari-jeep-on-the-trail.webp`); prioritize responsive variants only where transfer/decode cost matters. Large unused assets in `src/assets` do not automatically contribute to page transfer.

The root requests two Google font families through an external stylesheet with `display=swap` and preconnects (`src/routes/__root.tsx:122`). The observed session requested the font stylesheet but did not record a font-file download; therefore the intended webfont appearance was not verified. Check computed fonts, connection cost and layout shift on real browsers before considering reduced weights or self-hosting licensed fonts.

At **390 × 844**, homepage document width equaled viewport width (390 px), the mobile menu opened with seven working navigation anchors, and the initial screenshot was readable. The floating WhatsApp button overlaps part of the shared-package card near the bottom of this viewport. Give fixed controls safe spacing or hide/reposition them while interacting with the form. The quote sits in a long mobile form; test whether a compact price summary and a clearer request button reduce abandonment.

Alt attributes exist but several repeat commercial phrases instead of simply describing the pictured animal/vehicle (`src/data/media.ts:19`). Shorten them and verify that location, wildlife and ownership claims are true. A descriptive filename or `sample:false` flag does not establish photo provenance. Table wrappers intentionally scroll horizontally; test discoverability and keyboard access on narrow screens.

**Unavailable:** no CrUX/real-user baseline, Lighthouse report, verified field LCP/INP/CLS, or full Safari/Android/accessibility audit. Collect field data and run reproducible mobile lab tests on home, price, a package and a pickup page. Record test location, device/network throttling and runs. Target p75 LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 separately for mobile/desktop; Lighthouse cannot prove field INP. See [Web Vitals guidance](https://web.dev/articles/vitals).

## E. Prioritized findings

Priority: **P0** verified critical blocker; **P1** major issue; **P2** worthwhile improvement; **P3** optional. No P0 is assigned. Impact is qualitative, not a traffic or revenue forecast. Effort estimates are planning bands: S ≈ up to one developer day; M ≈ 2–5 days; L ≈ more than five days. Owner research and external waiting time are additional.

| ID | Priority | Evidence/path:line or URL | Problem | Expected impact | Confidence | Effort | Recommended fix | Acceptance criteria | Code-fixable or owner/external dependency |
|---|---|---|---|---|---|---|---|---|---|
| F01 | P1 | H/R all routes; homepage 308 → www with non-www canonical; `src/data/site-config.ts:8`, `src/lib/seo.ts:32`, `public/sitemap.xml:5`, `public/robots.txt:31`, `src/routes/__root.tsx:107` | **Confirmed defect:** canonical signals conflict with served host. | Clearer indexing consolidation and fewer redirecting references. | High for conflict; indexing impact unmeasured. | M | Choose one host; align redirects, config, root defaults, schema IDs, sitemap and support links. | All 17 final URLs are direct 200/self-canonical; opposite host permanently redirects with path/query preserved; no loop; sitemap uses final URLs. | Code + hosting owner; GSC validation. |
| F02 | P1 | S `src/routes/index.tsx:50`; `src/components/site/BookingForm.tsx:61`, `:82`; H initial and R hydrated homepage | **Confirmed defect:** default selection changes after hydration, LKR 32,000 full day → LKR 18,640 extended half day. | Stable quote and fewer confusing first impressions. | High | S | Initialize variant from the intended selection; keep server and initial client state deterministic. | Server HTML and hydrated first render show the same selected package, meal plan and total; no effect-driven default switch. | Code-fixable. |
| F03 | P1 | R Shared → Standard 5h selects 7h; S `BookingForm.tsx:82`, `:254` | **Confirmed defect:** category synchronization overwrites the clicked five-hour variant when entering half-day from another category. | Prevent wrong itinerary/price enquiries. | High | S | Use one authoritative variant state or prevent category effects from overwriting explicit choices. | From every other package, clicking Standard 5h retains 5h and its rate; morning/afternoon selection persists as intended. | Code-fixable. |
| F04 | P1 | R 8 shared guests → private still quotes 8; S `BookingForm.tsx:195`, `:515`; `src/data/safaris.ts:31` | **Confirmed defect:** internal guest count can exceed private jeep capacity; DOM select and summary disagree. | Avoid invalid/underquoted group requests. | High | S | Validate against current capacity and reconcile state on package changes; clarify multi-jeep shared requests. | Private one-jeep summary/message never accepts >6; selecting 7–8 produces an explicit multi-jeep quote path or requires a valid reduction. | Code + owner for multi-jeep rules. |
| F05 | P1 | H/R homepage; `BookingForm.tsx:105`, `:124`, `:387`, `:600` | **Confirmed inconsistency:** private “All-Inclusive” excludes the compulsory park charge. | Improve total-cost understanding and enquiry quality. | High | S–M | Rename private plan to “Jeep + meals”; show excluded estimates adjacent to totals, or implement an owner-approved truly inclusive product. | Labels, summary, WhatsApp message and content agree on ticket/meal/transfer scope; private subtotal is not presented as complete payable trip cost. | Code + owner for inclusions/pricing. |
| F06 | P1 | H/R homepage; `BookingForm.tsx:238`, `:619`, `:210`, `:185` | **Confirmed defect:** instant reservation/confirmation wording exceeds the enquiry action. | Set accurate expectations and reduce booking disputes. | High | S | Use “Request availability on WhatsApp”; explain when a booking becomes confirmed. | No instant-confirmed promise unless an actual confirmation system exists; CTA and message consistently request availability. | Copy/code; owner defines confirmation process. |
| F07 | P1 | H shared/price pages; `src/data/pages/tours.ts:322`, `:388`; `src/data/safaris.ts:143`; `BookingForm.tsx:97` | **Confirmed journey gaps:** shared full-day LKR 12,000/€65 and optional meals are advertised; calculator has only shared 7h and no shared meal selection. | Preserve high-intent shared enquiries and accurate quotes. | High | M | Add approved variants/add-ons or explicitly route them to a manual enquiry with their details preserved. | Every advertised shared duration/rate/add-on has a usable matching enquiry path; no silent 7h fallback; message carries requested details. | Code + owner confirms products/departures. |
| F08 | P1 | `src/data/safaris.ts:34`, `:37`, `:244`; `src/data/pages/park-and-planning.ts:235`; H price page | **Confirmed inconsistency / owner verification:** undated fixed FX/ticket assumptions; LKR 15,000 is ~$49 at 305, not ~$45; guide uses group/age estimates that form does not calculate. | Fewer misleading totals, especially families and national-tariff cases. | High for math/source gap; official fee accuracy unknown. | M | Centralize dated estimate methodology; distinguish fixed EUR products from conversions; gather age/category details or quote tickets manually. | One source/date for FX and fees; consistent arithmetic; group/age caveats; ticket estimate/transfer charges clearly outside subtotal or included in an approved total. | Code + owner/DWC evidence. |
| F09 | P2 | `src/data/pages/park-and-planning.ts:155`, `:160`, `:183`; `src/routes/index.tsx:249`; `public/llms.txt:9`; `src/data/seo-schemas.ts:187` | **Confirmed governance gap:** 2027 rates are marketed before 2027 without an explicit validity period; duplicated price content can drift. Not proof the future rates are false. | Maintain price credibility and reduce maintenance errors. | High for absence; commercial validity unknown. | M | Establish approved validity dates and generate content/schema/support summaries from the same offer matrix. | Owner approves valid-from/until; 2027 claim retained only with support; all channels agree; future external fees remain estimates. | Code + owner approval of actual rate card. |
| F10 | P1 | `src/data/site-config.ts:13`, `:18`, `:21`, `:28`, `:30`; H `/about`, `/contact` | **Confirmed information gap:** sparse identity, no displayed phone/email or verified review links. Licence field empty does not establish unlicensed operation. | Greater trust and alternative contact options. | High for omissions | M | Obtain and publish verified operator identity, reachable contact and profiles, subject to service-area privacy. | Contact/About/footer/schema use matching owner-confirmed facts; no fabricated licence/profile/address; WhatsApp number is visible/copyable where appropriate. | Primarily owner; code displays approved data. |
| F11 | P1 | S routes/registry/content; H page link graph; `src/data/pages/park-and-planning.ts:318` | **Confirmed information gap:** cancellation, refunds, booking terms and privacy not found; payment info only says currencies/on-the-day. | Reduce uncertainty before contacting/paying. | High | M | Publish owner-approved booking/payment/cancellation/closure/privacy terms and link at enquiry/quote steps. | Guests can find actual deposit, confirmation, cancellation, closure, refund and payment rules before committing; privacy explains WhatsApp/data handling truthfully. | Owner/policy advice + code. |
| F12 | P2 | `src/data/seo-schemas.ts:42`, `:55`, `:57`; `src/routes/__root.tsx:93`; H JSON-LD | **Confirmed hardcoding; truth unverified:** coordinates, hours, currency acceptance and local base lack owner-backed evidence in configuration. | More trustworthy local/entity information. | High for hardcoding; fact correctness unknown. | S–M | Confirm or omit unsupported optional fields; separate desk hours, pickup windows and park hours. | Public business facts match verified operation/profile; no invented coordinates or automatic use of park hours as office hours. | Owner facts + code. |
| F13 | P1 | S analytics/event search; `BookingForm.tsx:201`; `SiteLayout.tsx:37`; R network sample | **Confirmed instrumentation gap in inspected scope:** no observed visitor→click→enquiry→booking chain. Deployment-only analytics remain unverified. | Enables meaningful optimization and country choice. | High for source/sample; account state unknown. | M–L | Implement the measurement model in H after access/baselines; reconcile manual outcomes. | Events validated, clicks separate from enquiries/bookings, no PII in analytics, confirmed totals reconciled with ledger. | Code + owner/analytics/CRM access. |
| F14 | P2 | `src/data/pages/types.ts:60`; `ContentPage.tsx:113`, `:129`; package/pickup `cta.safari` fields | **Confirmed defect/opportunity:** intended safari preselection is unused by CTA rendering; home quote loses page/package/pickup context. | Less re-entry and fewer mismatched requests. | High | M | Carry safe variant/session/pickup context into quote initialization; preserve crawlable canonical pages. | Full-day page opens full-day quote; pickup route remains identifiable; invalid parameters fall back safely; canonical omits non-content quote parameters. | Code-fixable; owner confirms defaults. |
| F15 | P2 | `src/data/safaris.ts:133`; `src/data/pages/tours.ts:263`; `src/data/content.ts:18`; `src/data/pages/pickup.ts:391`; H relevant pages | **Confirmed wording conflicts plus unverified factual claims:** “5h” afternoon is 4.5h pickup-to-drop-off; free/low-cost Kataragama wording varies; peak-season/gate/block claims vary; Udawalawe description guarantees elephant encounters. | Accurate itineraries, fewer unrealistic expectations. | High for contradictions; operational facts need review. | M | Dispatch/DWC review of gates, distances, timings, closure statements and wildlife claims; publish ranges/conditions. | Clock arithmetic agrees; pickup/gate/drive durations separated; no wildlife guarantees; one pickup-fee policy; dated access sources. | Owner/expert + content/code. |
| F16 | P2 | H 17 pages/81 JSON blocks; `src/data/seo-schemas.ts:165`, `:170`; Google gallery/changelog | **Opportunity / unsupported availability concern:** unconditional InStock; incomplete variant representation; FAQ/TouristTrip not a safari rich-result route. | Accurate machine-readable offers and focused maintenance. | High for code; availability truth unverified. | M | Validate vocabulary and supported features; represent factual offers only; retain useful visible FAQs/breadcrumbs. | Schema validator/Rich Results Test reviewed separately; visible offers agree; no invented ratings or guaranteed rich-result claims. | Code + owner facts; Google determines display. |
| F17 | P2 | `public/sitemap.xml:6`; `src/data/pages/types.ts:64`; `src/test/app-routing.test.tsx:23` | **Maintenance opportunity:** manually duplicated sitemap/dates; tests only check inclusion. Common lastmod is not a proved falsehood. | Reduce future crawl metadata drift. | High | S–M | Generate/validate exact sitemap set from registry; use reviewed significant-update dates. | Unique canonical URLs only; exact route-set equality; valid XML; no future/automatic deploy dates; owner/content change log. | Code + editorial maintenance. |
| F18 | P2 | R resource sample; `src/data/media.ts:19`, `:79`; `__root.tsx:122`; images lack srcset | **Performance opportunity:** one-size images, font verification gap and potentially avoidable JS work; CWV failure unverified. | Potential faster mobile use. | Medium | M | Establish repeatable lab/field baseline; optimize measured bottlenecks with responsive images/fonts/bundle profiling. | Before/after resource and lab evidence; preserved image quality; field trends monitored independently; no unsupported INP claim. | Code + field/hosting data. |
| F19 | P2 | R screenshot at 390×844; `SiteLayout.tsx:147`; `BookingForm.tsx:309`, `:374` | **Observed mobile overlap / accessibility opportunity:** floating chat overlays a package card; selection buttons mainly convey state by styling. | Easier selection on small screens and assistive technology. | High for overlap/styling; full accessibility untested. | M | Safe-position fixed control; use appropriate radio/pressed semantics and keyboard focus/state announcements. | No blocked controls at 320/390/430px; package/plan/vehicle selection announced and keyboard usable; errors and price updates reviewed. | Code; real-device/assistive QA. |
| F20 | P2 | S/R unique pages; home/tours H1s; C research | **Opportunity:** broad homepage/hub intent overlap and generic expertise claims. No actual ranking cannibalization proved. | Better relevance and useful differentiation. | Medium | M | Give pages distinct jobs; add first-hand evidence and review GSC query/page overlap. | Each query cluster has a primary destination; useful context links remain; no unnecessary near-duplicate pages. | Content + GSC/owner evidence. |
| F21 | P2 | `site-config.ts:30`; `src/data/content.ts:97`; About/Contact; Google GBP guidance | **Owner/external opportunity:** actual profile eligibility, genuine reviews, citations and partnerships unverified. | Stronger local trust and referral discovery. | Medium | M plus ongoing work | Verify/complete eligible GBP and genuine review profiles; pursue relevant partnerships. | Verified entity links consistent; neutral review request process; no bought links, fake locations or manufactured reviews. | Owner/external. |
| F22 | P2 | Current official AI guidance; `public/llms.txt`; account access unavailable | **Unverified visibility/settings:** no evidence of AI inclusion/exclusion, impressions or citations. | Diagnose AI discovery without speculative projects. | High about access limit | S for access review | Check current Search generative AI setting/reports; prioritize accurate original content, crawlability and identity. | Account state documented; report baselines captured; no claim that llms.txt or special schema improves Google AI rankings. | GSC owner/external; content/code where verified. |
| F23 | P3 | H slash 307 and HTTP two-hop chain; `public/robots.txt:6`; `public/humans.txt:7` | **Optional hygiene:** permanent slash normalization uses temporary 307, redundant HTTP hop, ignored crawl-delay and stale support-file hosting/update statements. | Cleaner maintenance and minor redirect savings. | High | S–M | Set deliberate permanent normalization where appropriate; simplify crawler rules; correct or remove stale support facts. | Repeat GET matrix shows desired permanent paths without loops; support files truthful. | Hosting + code/docs. |

## F. Concrete page and booking improvements

Examples below are **proposed copy and behavior**, not implemented prices or invented policies. Existing rates are cited to illustrate repository arithmetic, not certified as official/current selling prices.

### Homepage and calculator

- Proposed title: **“Yala Park Safari | Private & Shared Jeep Tours”**. Keep the tours hub focused on comparing packages. Do not change titles simply to meet an arbitrary score.
- Replace “Instant Reservation” with **“Request a safari quote”**. Replace the submit label with **“Check availability on WhatsApp”**. Supporting text: **“Your message opens in WhatsApp. Our team will confirm availability, pickup and final costs.”** Do not promise a response deadline without owner evidence.
- Rename private meal tier **“Jeep + meals and water”**. Show “Jeep and meals subtotal” and a separate ticket estimate/transfer line. For the currently coded two-adult 7h luxury example: LKR 17,000 + 2 × 820 = **LKR 18,640 subtotal**; using the repository's undated LKR 15,000 adult estimate adds LKR 30,000, giving **LKR 48,640 estimated trip cost before any paid transfer**. Clearly mark the fee assumption pending verification. The UI currently displays only the subtotal prominently.
- Fix the three state transitions before adding variants. A single variant model should drive selection, displayed calculation, price tables, WhatsApp details and schema projections. Distinguish a literal EUR selling price from an approximate conversion of an LKR product.
- Let guests review/copy the enquiry even when a WhatsApp number is configured, and provide a visible verified number/alternate contact. This reduces dependence on pop-up behavior or the app installation. A plain external `wa.me` link is appropriate for simple chat CTAs; real navigation between site pages is already crawlable.

### Package and price pages

| Page | Concrete improvement |
|---|---|
| Tours hub | Comparison columns: private/shared, pickup-to-drop-off duration, expected in-park drive window, per-jeep/per-person basis, jeep/seat rate, tickets, meals, pickup scope and confirmation condition. Link each choice into the matching quote. |
| Full-day | Proposed title: **“Full-Day Private Yala Safari \| Itinerary & Jeep Price”**. Explain 05:00 pickup to 18:30 drop-off versus park entry/exit and midday rest. Meals should appear as optional wherever an itinerary describes lunch. Do not imply uninterrupted 13.5 hours of driving inside the park. |
| Half-day | Show three precise session choices with actual clock durations; retain existing prices only after owner approval. A clicked five-hour/afternoon variant must survive quote continuation. Place tickets-extra language next to “from” prices. |
| Shared | Show 7h and full-day as separate products if both truly run. Explain maximum passengers per jeep, group matching, any minimum departure, what happens if it does not fill, meal options and actual inclusion of tickets. “Advance” must say whether this is a deposit or the whole seat charge and when any remainder is due. |
| Price guide | Proposed title: **“Yala Safari Prices \| Jeep Rates & Park Entry Estimates”**, or retain 2027 only with an approved validity period. Add a “Rates checked / valid for” panel, sources, nationality/age assumptions and example totals. Avoid a single universal foreign-adult ticket fee when fixed vehicle/group charges change the per-person amount. |

### Planning, pickup and identity pages

- **Park guide:** have a knowledgeable operator verify gate-to-block mapping and permitted routes. The source alternately treats Katagamuwa as Block 1 and Block 5; a content audit cannot substitute for current DWC access confirmation. Remove search-engine-facing wording such as the “Travellers searching for Yalla…” paragraph (`park-and-planning.ts:121`) unless it helps a visitor. Link dated official rules/notices after verification.
- **Best time:** distinguish climatic tendencies, wildlife uncertainty and current access. Replace absolute year-round assurances with a dated conditions/closure notice and a contact path for travel dates. National arrival seasonality is not a wildlife-calendar source.
- **Leopard page:** retain the explicit no-guarantee answer. Add named guides' real observations, consented original examples and responsible-viewing methods. Claims of highest density, best probabilities or operator success rates need credible sources/records; do not fabricate percentages or imply exclusivity.
- **Tissamaharama/Kirinda:** maintain the useful neighborhood pickup table; identify whether times are examples/windows and confirm hotel coverage. Do not imply named hotels endorse the business.
- **Kataragama:** resolve free versus low-cost pickup across homepage, hub and detail page; verify gate/block access. Do not automatically promise free pickup at every hotel without boundaries.
- **Mirissa:** proposed lead: **“Request a combined transfer and private Yala safari quote from your Mirissa or Weligama hotel.”** Break out A/C transfer, jeep, tickets and return/one-way travel. Do not promise that whale watching returns early enough for a fixed same-day transfer without a contingency.
- **Udawalawe:** remove “guaranteed close-up elephant herds” (`pickup.ts:391`). Check whether quoted distances refer to town, jeep hub or actual gate; label endpoints. Confirm luggage arrangements without making unverified security guarantees.
- **South coast:** retain town-specific logistics on the existing page. Clearly state that transfer is separately quoted, and preserve chosen town in the message. Check travel times against dispatch experience and allow traffic/weather time.
- **About:** publish the owner/trading identity, named real guides and their verified experience, original fleet photos and actual ethical operating procedures. Add credentials only when supplied and applicable. Blank SLTDA configuration is a question for the owner, not permission to invent registration.
- **Contact:** display the verified WhatsApp number in copyable international format, an approved email/phone if available, reservation-desk hours/timezone, real operating base/service area and applicable policy links. Do not fabricate a customer-facing office or publish a private home address by default.

### Price and year consistency ledger

| Data surface | What is consistent | Confirmed limitation / action |
|---|---|---|
| `src/data/safaris.ts` | Base private rates: 5h 14k/17k, 7h 17k/19k, full day 28k/32k; shared 7h 8k/€45. | Two parallel collections (`safaris`, `SAFARI_PACKAGES`) and unused full-day shared fields can drift. No dated FX/fee or 2027 validity metadata. |
| `src/data/content.ts` and homepage | Same private rate levels and shared 7h base; FAQ advertises €65 shared full day. | Summary table omits shared full day; ticket USD shorthand is inconsistent with configured FX. |
| `src/data/pages/tours.ts` / price guide | Same private rates; shared full day shown at LKR 12k/€65; meal prices agree with package data. | Full-day shared and shared meal choices lack calculator paths; private-versus-inclusive comparison must include the different ticket scope. |
| Calculator | Private jeep + selected meals calculates correctly for currently retained guest state; shared7h uses 8k or €45. | Wrong/default/stale state issues; compulsory extra charges not in headline total; no nationality/age estimator. |
| Schema | Base offer values 28k, 14k and 8k match visible base choices; homepage modified date 29 November 2026. | No 2027 rate validity certification; no full variant offer matrix; fixed InStock. Do not add fictional validity dates. |
| `public/llms.txt` | Repeats main 2027 package rates including full-day shared. | Another manually maintained source; its existence does not fix the calculator or establish Google AI visibility. |
| Sitemap / humans | Sitemap matches content-update date, 29 November. | `humans.txt` says 16 October and Cloudflare; clarify what those facts refer to or remove stale claims. Neither file proves 2027 fee validity. |

The “three or more guests → private is cheaper” advice at `tours.ts:375` compares jeep/seat costs without fully reconciling ticket-inclusive EUR products. Under the repository's own assumptions, three €45 seats approximate LKR 45,225 at 335/€, while a 7h private jeep plus three LKR 15,000 estimates is LKR 62,000 before meals. This illustrates why the claim needs a like-for-like comparison; it does **not** validate the ticket estimate or EUR economics. Confirm actual rules and inclusions before publishing savings claims.

## Local search, authority and Google's AI search features

### Business Profile and genuine authority

**Eligibility is conditional, not verified.** An operator that actually serves travelers in person can potentially qualify for Google Business Profile. A lead-generation-only or online-only business does not qualify under the same rule. Confirm that this business genuinely operates the safaris, who controls the profile and whether customers can visit its base. Use the actual real-world business name and a storefront/service-area setup appropriate to the operation. See [eligibility](https://support.google.com/business/answer/13763036) and [representation rules](https://support.google.com/business/answer/3038177).

No uniquely matched GBP, Tripadvisor or social profile was verified for this exact operator. The generic name makes false matches possible. Empty `sameAs` is not proof no profile exists. Ask for owner-controlled URLs and reconcile business name, contact, service area, hours and website. Maintain one eligible profile, with the appropriate primary category available in the local account; do not invent offices at the park or pickup towns.

Seek genuine reviews from actual completed-trip guests with a neutral request process. Do not gate requests by satisfaction, incentivize positive feedback or show sample reviews as real. Link authentic profiles; use review text/photos on the website only with appropriate permission and attribution. Do not automatically mark up third-party or self-serving LocalBusiness ratings to seek Google stars.

Authority actions should serve travelers: accurate SLTDA/operator listings if eligible, relevant local tourism organizations, partner guesthouses and hotels, responsible destination-management companies, and original field contributions for wildlife/travel publications. Agree useful hotel pickup information and referral arrangements; disclose commercial relationships where appropriate. Publish first-hand itineraries and ethical-viewing evidence that partners can reference. Avoid bulk directories, purchased link placements, reciprocal-link schemes, fabricated press and copying competitors. Measure referral enquiries and bookings, not just acquired-link counts.

### AI visibility: supported practices and unknowns

Actual AI citations/impressions are **unverified**. Current [Google AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), updated 2 December 2026, emphasizes useful original content, accurate facts and technical accessibility. It states that Google Search ignores `llms.txt` for visibility/ranking and requires no special AI schema. Treat that existing file as optional documentation, not an SEO growth project.

Check the property's current [Search generative AI control](https://support.google.com/webmasters/answer/16908024), including inheritance, and baseline the [Generative AI performance report](https://support.google.com/webmasters/answer/16984139) described in Google's current documentation. Account state and report availability were not inspected. No inclusion or change is implied by index/follow tags alone. Keep AI referrals, Search impressions and actual confirmed bookings as separate measures. Any manual citation monitoring must record query, date, market and interface; a single generated answer is not a stable ranking.

## G. Sequenced 30/60/90-day plan

Time bands begin when implementation is authorized and the operator supplies required facts. They are a sequence, not a promise that external verification/indexing will finish on schedule.

| Period | Work sequence | Owner/dependencies | Completion evidence |
|---|---|---|---|
| Days 1–7 | Obtain hosting/GSC access; document preferred host and baseline. Resolve F01. Reproduce and fix F02–F04; correct confirmation and private meal-tier wording F05/F06. | Developer; hosting owner; operator confirms intended default/wording. | Production GET matrix, stable SSR/hydrated quote and package/capacity regression checks. |
| Days 8–30 | Approve one product/rate matrix including shared full day/meals, payment basis and pickup. Resolve F07–F09/F14. Obtain identity/policies and publish verified details F10–F12/F15. Design and validate measurement F13. | Operator supplies rate/fee/FX sources, business/policy facts; analytics owner. | Consistent UI/message/schema/price examples; every offer has an enquiry path; privacy/terms visible; test click separated from booking record. |
| Days 31–60 | Review GSC indexing/canonical results and real enquiries. Validate schema and exact sitemap; mobile/accessibility and repeatable performance checks. Improve high-intent price/package/pickup content. Complete eligible GBP/review links. | Developer, content owner, GSC/GBP access, genuine assets. | URL Inspection samples, validation records, mobile QA, first lab/field baseline and reconciled enquiry ledger. |
| Days 61–90 | Re-rank countries from qualified enquiries/bookings. Test one evidence-backed language/content pilot if support exists. Begin useful hotel/DMC/wildlife partnerships. Refine form/mobile bottlenecks and monitor outcomes. | Owner, native reviewer where justified, partners; sufficient observations. | Country/landing-page cohort comparison, language maintenance plan if approved, referral outcomes and booking attribution with limitations. |

Do not wait for all long-term authority work before correcting the live booking inconsistencies. Conversely, do not publish invented terms or owner details to meet a deadline.

## H. Measurement plan and required baselines

### Define outcomes before instrumenting

| Stage | Definition | Collection / validation | Counted as confirmed booking? |
|---|---|---|---|
| Organic landing | A measured session/landing from an identified search source, subject to consent and attribution limits. | GSC and analytics have different definitions; retain both. | No |
| Quote interaction | Visitor deliberately chooses a package or edits a quote field. | Optional `quote_start` / `quote_option_change` events with safe product identifiers. Avoid firing on automatic hydration/default changes. | No |
| WhatsApp click | Visitor activates a valid chat link or form action attempting to open WhatsApp. | `whatsapp_click`, distinguishing header/floating/page/form CTA, source path and safe variant. Test all entry points and deduplicate one action. | No |
| Received enquiry | Team actually receives a new message about a trip. | Manual ledger/CRM or an authorized WhatsApp Business integration. A link click cannot establish delivery. | No |
| Qualified enquiry | Agreed operational rule: genuine travel intent with useful date/party/pickup details and service fit. | Reservation staff apply a documented status/reason. Spam, duplicates and unrelated contacts tracked separately. | No |
| Availability/quote confirmed | Team sends a specific available offer and final inclusions/total. | CRM/ledger timestamp, quote version and currency. | No, unless the owner's actual booking policy defines this stage as a booking and guest acceptance is recorded. |
| Confirmed booking | Guest acceptance plus any deposit/payment/other condition required by the real booking policy. | Unique booking ID, booking timestamp, travel date, value/currency, agreed status and reconciliation. | Yes |
| Completed/cancelled/refunded | Final service/outcome and monetary adjustments. | Ledger reconciliation; preserve original booking and net result. | Report separately; use net outcomes for value analysis. |

No current counts, conversion rates or revenues were supplied; all are **baseline required**, not zero.

### Minimum data model

- Anonymous website events: event timestamp, page path, CTA location, package/variant/session, party-size band, chosen currency and ticket/meal option where appropriate. Avoid names, WhatsApp numbers, hotel/free-text notes, full enquiry messages and identifying query strings in analytics.
- Maintain a random enquiry reference in the prefilled message if approved. Map it to the user's click context with a documented privacy/retention approach; the traveler can edit/remove it, so attribution will be incomplete. Do not use a phone number as an analytics identifier.
- Booking ledger: enquiry reference, received/qualified/quoted/confirmed/completed timestamps, self-declared residence/nationality when useful and appropriate, party makeup, requested/actual pickup, product, final currency/value, variable cost or contribution margin, cancellation/refund, source confidence and reason lost. Keep personal contact details in the operational system with controlled access, not in analytics events.
- Separate reservation and travel dates; test data must be flagged/excluded. Use Asia/Colombo for desk operations and documented reporting timezones.
- Confirm whether analytics is injected only through hosting/tag settings before installing a second implementation. Publish truthful privacy information and obtain any required consent based on the actual tool configuration and markets.

### Baselines and review cadence

| Baseline required | Scope / comparison | Decision enabled |
|---|---|---|
| Search Console Search performance | Available 16-month history; last 90 days and comparable prior/year period; country, query, page, device, brand/non-brand and query intent. Exports may omit anonymized/low-volume query detail. | Validate target countries and page roles, understand seasonality and detect real overlap. |
| GSC indexing/crawl/sitemaps | Indexed vs submitted, exclusions, chosen vs declared canonical for both hosts, Crawl Stats, manual/security actions, enhancement reports. | Confirm consolidation and discover actual indexing failures. |
| Analytics / server logs | Available 90+ days; organic landing cohorts, CTA usage, form interaction and device; verify consent/ad-blocking and referrer loss. | Identify journey friction without equating clicks to leads. |
| Enquiry and booking history | Available 6–12 months, or start collection now; deduplicate people/trips and reconcile with receipts/ledger. | Country/offer quality, close rates and real booking value. |
| GBP performance and review inventory | Verified profile, genuine review URLs, actions and referral attribution where available. | Local discovery and trust needs. |
| Performance | CrUX/GSC rolling field data when sufficient; consented RUM if appropriate; repeatable mobile lab runs by page template and target geography. | Prioritize actual LCP/INP/CLS and loading bottlenecks. |
| AI features | Property inclusion setting and current GSC AI reports; attributable referrals and safe manual observation. | Assess actual visibility and business outcomes without speculative “AI SEO scores.” |

Review technical and instrument correctness weekly during rollout. Review country/landing cohorts monthly, separating WhatsApp click rate, received-enquiry rate, qualified-enquiry rate, booking close rate, average confirmed value, net value after refunds and margin where supplied. Use matching denominators and explicit attribution confidence. Do not divide raw GSC clicks by CRM bookings as though each click were a uniquely tracked traveler.

For low-volume cohorts, show counts and uncertainty instead of declaring a winning country or A/B test. Compare comparable periods and annotate site releases, holiday/park closures and rate changes. Set numerical targets only after baselines and operating capacity are known. No traffic forecast or ranking guarantee is defensible from the available evidence.

## I. Missing access, owner questions and limitations

### Owner information needed

1. What is the exact legal/trading operator identity, real base/service area and customer-facing contact? Is this business the safari operator, an agent or a referral service? Which licences/registrations are actually held and applicable? Supply verifiable details rather than filling templates with assumed credentials.
2. Which exact GBP, Tripadvisor and social URLs belong to this operator? Who manages them? Is there a customer-facing staffed location, or only a service base? Which address details may be public?
3. Are the advertised 2027 rates approved, and for what travel dates? Is LKR the settlement currency for all private trips? Are €45/€65 fixed selling prices, and what exactly do they include? Is the LKR shared “advance” the full seat price or a deposit?
4. Are shared full-day departures and shared meal add-ons genuinely available? What minimum/maximum passenger, multiple-jeep and unmatched-departure rules apply? Which breakfast/lunch options can be provided on afternoon trips?
5. Provide a current DWC tariff/official notice or representative lawful receipt with issue date, park/gate, nationality/age bands, fixed group/vehicle charges and taxes. Which source/date supports FX references? Do not use competitor prices as official tariff proof.
6. Which pickup zones are truly free, particularly Kataragama? What are typical pickup/gate/drop-off ranges? Confirm gate/block access, closures, permitted midday activity and transfer routes/endpoints with dispatch/current DWC information.
7. What makes a booking confirmed? What are payment/deposit, currency conversion, cancellation/no-show, park/weather closure, operator cancellation and refund rules? Who controls/stores enquiry data, for how long, and which third parties receive it?
8. Which guide names, experience, qualifications, languages, photos and fleet features can be substantiated and published? Are photo/review permissions documented? Can the desk support German/French enquiries if pages are translated?
9. Supply GSC, analytics, hosting and GBP read access/exports plus a privacy-safe enquiry/booking ledger. Confirm who controls production host redirects and how Lovable commits reach Vercel. Do not share credentials in public report files.

### Limits on conclusions

- Production observations are a dated snapshot; repository commit identity was not matched to a verified production deployment ID. Similar content does not prove identical builds.
- HTTP coverage was comprehensive for the registered route set; browser interaction and screenshot coverage was limited to the homepage and stated flows at one viewport. This is not a full browser/accessibility certification.
- The single live 404 test passed; additional malformed/historic paths, all slash/case/parameter combinations and geographic delivery were not exhausted. No live 500 was deliberately caused. Source error handling is not production 500 verification.
- No live Rich Results Test/Schema.org validator report was obtained. JSON syntax validation is explicitly narrower.
- No private SEO, analytics, booking or real-user performance data was available. Indexing, actual rankings, penalties, backlinks, field CWV and conversion loss are unknown.
- Tourism data and sampled search pages support hypotheses, not country-specific Yala volume, exact rankings, profitability or wildlife outcomes.
- No uniquely identified business review profile or factual credential/photo provenance was verified. No claim that the business is unlicensed, has no real reviews or uses stock photos is made.

### Dated source register

All sources accessed **13 December 2026**. Page dates/years are reported only where visible; search snippets' relative crawl dates are not treated as publication dates. Linked policies/guidance should be rechecked when implementation begins.

| Source | Use / period |
|---|---|
| [SLTDA all-country index](https://www.sltda.gov.lk/en/tourist-arrivals-from-all-countries), [Jan–Nov 2026 PDF](https://www.sltda.gov.lk/storage/common_media/All_Countries-Jan-Nov%20-2026.pdf) | Current official country-arrival series used consistently for the provisional shortlist. Not safari demand. |
| [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) | Redirect/canonical/sitemap signal alignment. |
| [Google sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [robots specification](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) | Accurate significant-update dates, ignored sitemap fields and unsupported crawl-delay. |
| [Google title links](https://developers.google.com/search/docs/appearance/title-link) | Descriptive titles; no guaranteed displayed title/length. |
| [Google schema gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), [schema policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [local business guidance](https://developers.google.com/search/docs/appearance/structured-data/local-business) | Separate vocabulary, accuracy and supported Google features. |
| [Google documentation updates](https://developers.google.com/search/updates) | Current FAQ rich-result deprecation, effective 7 May 2026. |
| [Multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites), [hreflang equivalents](https://developers.google.com/search/docs/specialty/international/localized-versions) | Real language URLs and equivalent-page annotations; no geo meta targeting. |
| [Google AI optimization](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Page updated 2 December 2026; current practices and unsupported AI-file/schema claims. |
| [Search generative AI control](https://support.google.com/webmasters/answer/16908024), [AI performance report](https://support.google.com/webmasters/answer/16984139) | Current documented account checks; no property state was inspected. |
| [GBP eligibility](https://support.google.com/business/answer/13763036), [business representation](https://support.google.com/business/answer/3038177) | Conditional eligibility and accurate identity/location. |
| [Web Vitals](https://web.dev/articles/vitals) | Field metric definitions/thresholds and p75 evaluation. |
| [Yala Safari LK packages](https://yalasafarilk.com/safari-packages/), [Leopard Yala cost guide](https://www.leopardyalasafari.com/journal/what-a-jeep-actually-costs/), [Ceylon Yala prices](https://ceylonyala.com/safari-prices/), [Viator product 86951P2](https://www.viator.com/tours/Yala-National-Park/Private-Tour-Yala-National-Park-Safari/d24382-86951P2) | Four specifically examined competitors: three local sellers and one large platform. Their claims/policies are not this business's facts. |
| [German booking example](https://www.yalasrilanka.lk/yala-safari-ride/de), [French product example](https://www.civitatis.com/fr/ella/safari-parc-yala) | Evidence of language-specific competition only. |

Production evidence: direct GET samples on 13 December around **23:42–23:44 Asia/Colombo**, with Vercel date/redirect headers; subsequent browser checks on the same audit date. Temporary response bodies/headers and mobile screenshot were saved under `%TEMP%/yala-seo-audit-20261213` for inspection. Key statuses, values and reproductions are recorded in this report so its findings do not depend on retaining temporary files.

## Implementation backlog — ready for a developer after authorization

This is a proposed backlog. **Stop at delivery of this report; implementation has not begun.** Use ordinary new commits; do not rewrite Lovable-synchronized history.

| Sequence / ticket | Files or system | Required work | Validation / definition of done | Dependency |
|---|---|---|---|---|
| 1. Canonical host alignment — F01 | Hosting domain/redirect settings; `src/data/site-config.ts`; `src/routes/__root.tsx`; `public/robots.txt`, `sitemap.xml`, `llms.txt`; schema helpers | Document host decision, update all identity/share/canonical URLs and serving redirects together. Preserve existing paths. | Run GET matrix for both schemes/hosts, all 17 URLs, one missing URL, slash and UTM samples. Correct final 200/self-canonicals; GSC inspection after recrawl. | Hosting/GSC owner; record existing signals first. |
| 2. Deterministic package state — F02/F03 | `src/routes/index.tsx`; `src/components/site/BookingForm.tsx` | Establish one package variant as authoritative; eliminate initial full-day/half-day jump and category overwrite. | Meaningful regression tests: SSR/hydrated default agreement; every cross-category transition to Standard5h; session and vehicle price stay correct. | Owner confirms intended default. |
| 3. Capacity validation — F04 | `BookingForm.tsx`; `src/data/safaris.ts` | Validate state and message against selected package capacity; reconcile stale guest state; provide deliberate multi-jeep/manual path. | Reproduce 8 shared → private; no single-jeep quote for eight; DOM count and calculation agree; 1/6 boundary checks. | Owner defines handling for >6 guests. |
| 4. Enquiry language and total scope — F05/F06 | `BookingForm.tsx`; `ContentPage.tsx`; homepage/content data | Rename private meal plan; remove unsupported instant-confirmation language; label subtotal/extras and actual enquiry step consistently. | Review visible UI and intercepted/stubbed WhatsApp message; no real messages required for tests. Ticket, meal, transfer and confirmation scope agree. | Owner confirms process. |
| 5. Unified offer/rate model — F07–F09/F16 | `src/data/safaris.ts`, `content.ts`, `pages/tours.ts`, `pages/park-and-planning.ts`, `seo-schemas.ts`; support-file generation | Model duration/session/type/price basis/currency/inclusions/validity and estimate source/date. Generate summaries; add or manually route shared full-day/meals. | Approved matrix fixtures drive correct 5h/7h/full-day, private/shared, vehicle, meals and currency calculations; guide/schema/message agree. Do not falsely infer an LKR conversion for a fixed EUR product. | Approved rate card, DWC/FX evidence and shared rules. |
| 6. Quote continuation — F14 | `ContentPage.tsx`; homepage quote initialization | Use `cta.safari`/a safe richer variant reference; retain pickup/page context and valid session. | Full-day, half-day and Mirissa journeys arrive with correct request context; malformed values rejected; clean canonicals remain. | Ticket 2; owner confirms defaults. |
| 7. Verified identity and policies — F10–F12/F15 | `site-config.ts`, company/planning/pickup data, new policy routes and registry as needed | Publish owner facts/terms; remove unverified optional schema facts; correct duration/pickup/wildlife contradictions. | Owner reviews facts and policies; links reachable from quote/footer/contact; true one-page/one-title behavior and sitemap coverage for new public routes. | Owner provides content/facts; policy advice where needed. |
| 8. Measurement and reconciliation — F13/F22 | Analytics integration/event helper; all WhatsApp entry points; operational ledger/CRM | Add privacy-appropriate events, reference strategy and outcome definitions; inspect current GSC AI controls/reports. | Debug one event per action; no PII/message contents; test enquiry and booking records distinct; ledger reconciles confirmations/refunds. | Account access, actual booking rule, privacy implementation choices. |
| 9. SEO validation and sitemap governance — F16/F17 | Existing routing tests; sitemap process; schema projections | Validate exact canonical route set, XML and significant update dates; assess supported rich results separately. | Existing two tests still pass; meaningful additional exact-set/URL/schema checks; no invented eligibility or dates; real 404/500 behavior preserved. | Tickets 1/5/7. |
| 10. Mobile/accessibility and measured performance — F18/F19 | Fixed chat control, booking selectors, images/media, font/root configuration as evidence dictates | Fix overlap and selection semantics; collect reproducible baseline before image/font/JS changes. | Real-device/keyboard checks at narrow widths; documented before/after lab measurements; field metrics reported separately. | Baseline data; optimize only measured problems. |
| 11. Content, countries and authority — F20/F21 | Existing landing pages; owner profiles/partners | Add verified first-hand proof; review query/page overlap; choose country/language pilot using qualified-booking evidence. | Distinct page purposes, genuine sources/photos/reviews, maintained language support if introduced; referral and booking outcomes tracked. | Enough valid observations; owner assets/profile access. |
| 12. Optional hygiene — F23 | Redirect config, robots, humans/support files | Use intentional permanent slash normalization, reduce redundant hops where feasible and remove stale/ignored claims. | Repeat GET checks; support facts accurate; no change to useful crawlability. | Hosting access; after primary fixes. |
