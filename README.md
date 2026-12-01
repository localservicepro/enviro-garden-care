# Enviro Garden Care & Odd Jobs — website

Static, dependency-free website for **Enviro Garden Care & Odd Jobs**, a Pimpama-based
lawn mowing and garden maintenance business servicing the Northern Gold Coast.

Built to the spec in **`build/seo-research-source.html`** (Local Service Pro SEO
Research & Strategy, 4 Sep 2026) — every meta title, H1, keyword target and FAQ answer
comes from that document.

---

## Pages

| URL | Served by | Primary keyword | Vol/mo | Difficulty |
|---|---|---|---|---|
| `/` | `index.html` | lawn mowing gold coast | 320 | 10 |
| `/services/lawn-mowing/` | `services/lawn-mowing/index.html` | lawn mowing coomera | 50 | 13 |
| `/services/acreage-mowing/` | `services/acreage-mowing/index.html` | acreage mowing gold coast | 70 | 12 |
| `/services/garden-maintenance/` | `services/garden-maintenance/index.html` | garden maintenance gold coast | 140 | 13 |
| `/services/green-waste-removal/` | `services/green-waste-removal/index.html` | green waste removal gold coast | 50 | 23 |
| `/services/commercial-property-maintenance/` | …`/index.html` | commercial property maintenance gold coast | high intent | — |
| `/services/odd-jobs-handyman/` | …`/index.html` | odd jobs handyman gold coast | long-tail | — |
| `/services/` | `services/index.html` | services hub (no competing target) | — | — |
| `/about/` | `about/index.html` | family-owned lawn mowing (was *battery powered* — see Strategy flags) | differentiator | — |
| `/contact/` | `contact/index.html` | quotes and contact | — | — |
| `/thank-you/` | `thank-you/index.html` | form redirect target (`noindex`) | — | — |
| `/404.html` | `404.html` | not found (`noindex`) | — | — |

No two pages share a primary target, per the research's keyword map.

> **Note on `/services/odd-jobs-handyman/`:** this page is *in addition* to the five service
> pages the research specifies. "& Odd Jobs" is half the business name and a real
> revenue line (flat pack and trampoline assembly, fence painting, flyscreens, local
> transport), so it earned a page. It targets a distinct long-tail term and cannibalises
> nothing. Remove it from `SERVICES` in `build/data.py` if you'd rather stick to five.

---

## Build

The HTML is **generated** — edit the Python source, not the `.html` files, or your
changes will be overwritten on the next build.

```bash
python3 build/build.py    # writes all HTML + sitemap.xml + robots.txt
python3 build/check.py     # validates the output (must exit 0)
```

| File | What lives there |
|---|---|
| `build/data.py` | All business facts, services, suburbs, FAQs, form fields |
| `build/templates.py` | Header, footer, schema, reusable components |
| `build/pages.py` | Page bodies and copy |
| `build/build.py` | Orchestrator |
| `build/check.py` | Post-build validation |
| `build/tests/` | Browser checks (see its README) |

`check.py` enforces: valid JSON-LD, one `<h1>` per page, no broken internal links,
no duplicate titles/descriptions/canonicals, alt text on every image, no CRM tracking script or old lead route,
map embeds on home/about/contact, every form posting multipart to the Sales Brain lead endpoint
with every field, sitemap coverage, and keyword placement in
title / H1 / first 100 words. It also asserts that **no link, asset or form action
exposes a `.html` extension** (only `/404.html` is allowed) and that every internal
reference is root-relative and resolves to a real file.

### URLs

Every page is written as a **directory index** (`about/index.html`), so URLs are
extensionless on any static host — Apache, nginx, GitHub Pages, Netlify, Vercel,
Cloudflare Pages — with **no rewrite rules and no "pretty URLs" setting**. There is
nothing to configure.

All internal links, assets and form actions are **root-relative** (`/about/`,
`/assets/css/style.css`), which assumes the site is served from the domain root. It is
— canonicals are already absolute at `envirogardencare.com.au`. If it ever moves to a
subdirectory, `page_url()` in `build/templates.py` is the one place to change.

URLs carry a trailing slash (`/about/`) because that is the literal path the directory
index serves, and canonicals and `sitemap.xml` match it exactly. Most hosts redirect
`/about` → `/about/` automatically. If yours is configured the other way round and
strips trailing slashes, change `page_url()` and rebuild so canonicals keep matching
the URL actually served — a mismatch there splits ranking signals.

`404.html` stays a flat file at the root because that is where hosts look for it.

### Deploying

Upload the repository root. There is no build step at runtime, no framework and no npm
dependency in the shipped site.

---

## Client review — Change Doc applied

The client's review (Google Sheet **Change Doc – Enviro Garden Care & Odd Jobs**, rows
7–94, from the 15 Sep Loom plus LSP's 21 Sep additions) has been applied. Every row is
cited in the source as `CD r<n>` where it lands. In summary:

| Theme | Rows | What changed |
|---|---|---|
| Service area wording | 7, 17, 18, 22, 32, 37, 47–48, 51–52, 56, 59–60, 67, 76, 79 | "Parkwood to Windaroo and all suburbs in between" everywhere; no "corridor" |
| Brisbane | 8, 21, 40, 87 | Every mention removed |
| Frequencies | 9, 23, 30, 33, 38, 42, 65, 93 | Fortnightly, three-weekly through winter, or one-off (confirmed 23 Sep). No "monthly" |
| Sundays | 10, 29, 34, 77, 81, 86 | Every mention removed |
| Green waste | 11, 26, 30, 36, 39, 41, 43, 46, 49, 54, 57, 62, 84 | Default is the customer's green bin; removal only "for an additional charge"; trust-bar item gone |
| Battery | 12, 29, 34, 43, 61, 63, 64, 71, 78, 89, 90 | Removed entirely (client, 23 Sep) — `check.py` fails on the word |
| Pricing language | 13, 19, 45, 80, 82, 85 | "An approximate price, pending inspection"; buttons say *free estimate*, never *free quote* |
| Owner & address | 14, 73, 88, 94 | "Shanon of Pimpama"; "Pimpama QLD 4209" only in visible copy |
| "Round" → "business" | 15, 72, 74 | Family-owned business wording |
| Odd jobs | 68, 69 | "…during the quieter months"; fence painting and picture hanging removed |
| Form | 20, 83 | Job type dropdown; property-photo upload (see Lead capture) |
| Metas & schema | 89, 90, 91 | Rewritten to match |
| Photos | 16, 23–28, 31, 44, 50, 55, 58, 66, 70, 75 | Every slot assigned by eye from the full folder (23 Sep) — see **Photos** |

`build/check.py` now fails the build if any banned phrase (corridor, Brisbane, monthly,
Sunday, surname, street, "free quote", "no extra charge", …) reappears in visible copy,
if "battery" reappears anywhere, if green-waste removal is stated
without "additional charge", or if any photo is used twice on a page.

**Rows 92–94 closed by the client on 23 Sep:** "corridor" is out site-wide (row 92,
enforced by `check.py`); frequencies are fortnightly, three-weekly through winter, or
one-off (row 93); the street address stays in the hidden schema and the Google map but
out of visible copy (row 94).

### Strategy flags — resolved by the client on 23 Sep

Three of the client's review requests cut against the SEO research. They were raised
with the client; the outcomes:

1. **Battery-powered mowing is gone for good.** The research's differentiator ("nobody
   on page one owns the quiet/battery angle") was never true — petrol does most jobs and
   the client does not want battery mentioned at all. Every battery line and the battery
   FAQ have been removed; `check.py` now fails the build on the word. The About page
   targets *family-owned lawn mowing* instead.
2. **The homepage H1 has its suburbs back.** The client agreed: the H1 is *Lawn Mowing
   Gold Coast — Pimpama to Coomera and the Northern Suburbs*, with *Parkwood to Windaroo
   and all suburbs in between* as a smaller line directly beneath it (`.hero__range`).
   The CD r17 ban on "Pimpama to Coomera" in `check.py` was lifted for this.
3. **Street address stays behind the scenes.** In `LocalBusiness` schema and the Google
   map embed, out of visible copy. The GBP keeps its physical address, so NAP stays
   consistent.

Minor, no action needed: "Get a free quote" became "Get a free estimate" on every
button (an estimate *is* an approximate price, and it keeps the CTA short); the odd-jobs
page now says those jobs are seasonal, which will reduce enquiries but is the truth.

### Photos — assigned by eye on 23 Sep

Every file in both Drive folders (47) was downloaded through the Drive connector and
looked at, then every slot was reassigned to match its section. The catalogue lives as
comments in `POOL` in `build/data.py`. What the look revealed:

- Four of the "originals" are the same before/after collage at four sizes; the
  four ride-on shots are one riverside scene; `hero` and one 14 Sep upload are the same
  house-14 lawn; `van 2`/`van 3` are 640px copies of a 14 Sep upload. Only the largest
  copy of each scene is used now.
- The file labelled "mower close-up" was actually Shanon's daughter hosing the lawn. It is
  no longer the home-page "why" image (that is now the top-down manicured lawn, `resi 3`).
- **Deliberately not used:** `commercial 3` (night shot, readable number plate on a
  parked car), `commercial 2` (other businesses' signage and a "FOR SALE" sign in the ute),
  two 14 Sep uploads with readable plates on customers'/neighbours' cars, and the sunset
  trailer frame whose own plate is readable (the side-on frame from the same evening is
  used instead). `garden cleanup.png` arrived as a 2.4 MB re-save on 29 Sep, was checked
  (before/after of a side-path clean-up, no faces or plates) and sits in the green-waste
  gallery.
- **Two things for the client to confirm:** (1) the About-page gallery now uses the photo
  of Shanon with his two children behind the mower, and the daughter thumbs-up photo stays
  on the home, lawn-mowing and odd-jobs pages as requested in the Loom — both show
  children's faces, which is his call; (2) the van photo at the industrial estate shows the
  van's own number plate. Both are one-line swaps in `IMG`/galleries if he prefers not.

| Slot | Now |
|---|---|
| Home hero | house-14 lawn with the EGC "proudly maintained by" sign |
| Home "why" | top-down manicured lawn + box hedge with the ute and trailer (`resi 3`) |
| About image | elevated mown front lawn, ute + trailer kerbside (`resi 2`) |
| CTA band | side-on branded trailer against cane at sunset |
| Lawn Mowing card | `resi 1` — mown small front lawn from the carport |
| Acreage card | `acreage 1` — zero-turn on a mown acreage lawn, blue sky |
| Garden card | close-up of a freshly squared-off hedge |
| Green Waste card | trailer tipping green waste, sunny |
| Commercial card | `commercial 1` — branded trailer outside industrial units |
| Odd Jobs card | nature strip along a stone-clad house with the EGC ute (residential) |
| Galleries | hedges on the garden page, acreage on the acreage page, trailer + before/after on green waste, vehicles on commercial — see `GALLERY_*` |

Alt text now describes what is in frame. No suburb is claimed for a photo unless the
client says where it was taken; earlier alts had guessed suburbs and those are gone.

Every photo is now served from the site itself (`assets/img/`, WebP). Nothing is
hot-linked from Drive, so the client's folder sharing no longer matters. See
**4. Images** below for how they are generated.

An **NDIS Registered Provider** badge sits in the Temporary Photos folder. If Shanon is
NDIS-registered, *ndis lawn mowing gold coast* (50/mo, difficulty 5) is the easiest term
in the whole research and deserves a page — confirm before using the badge.

---

## ⚠️ Before launch

### 1. Lead capture — through Sales Brain (switched over 1 Dec 2026)

Every quote form posts `multipart/form-data` to Sales Brain's lead endpoint
(`LEAD_FORM["action"]` in `build/data.py`). Sales Brain saves the lead and puts it into
the client's GoHighLevel through its own connection (fields mapped, Lead Source and
contact source set, photos attached). There is **no GHL tracking script, no GHL form
embed and no serverless function** on this site any more: `api/quote.js`,
`api/README.md`, `scripts/list-custom-fields.mjs` and `build/tests/quote.test.js` were
removed so each enquiry reaches the CRM once. `check.py` fails the build if any of them
come back.

With JS, `assets/js/main.js` validates with visible messages, shrinks the photos to
1600px JPEG, sends the same `FormData` by `fetch()` with `Accept: application/json` and
then goes to `/thank-you/?name=<first name>`. On a network error it falls back to a
normal form post. Without JS the browser posts the form and the endpoint redirects to
the hidden `redirect` field (`https://envirogardencare.com.au/thank-you/`).

Each form also carries hidden `source_page` (the page path) and the honeypot `_hp_url`
(off-screen, `tabindex="-1"`, judged by Sales Brain).

Field names, labels and choices are unchanged:

| Form label | `name` attribute |
|---|---|
| Name | `full_name` |
| Email | `email` |
| Phone | `phone` |
| Property Address | `property_address` |
| Property Size | `property_size` |
| Service Needed | `service_needed` |
| Job Type *(CD r83)* | `job_type` |
| Photos of the property *(CD r20)* | `photos` (files, up to 6) |
| Job Notes | `job_notes` |

The Search Console verification tag, GA4 and the `generate_lead` event on `/thank-you/`
(Sales Brain's analytics block) now live in `SB_ANALYTICS` in `build/data.py`, so a
rebuild keeps them on every page.

### 2. Trading hours — confirmed 29 Sep

`Mon–Fri 08:00–17:00, Sat 08:00–12:00`, matching the Google Business Profile. Saturday
is phone enquiries only, no on-site work: the footer labels it "phone only" with a note,
and the contact FAQ says the same. Both days stay in `openingHoursSpecification`
because the business is reachable. Source: `BIZ["hours"]` in `build/data.py`.

### 3. Reviews — real, verbatim

The **4.9 from 62 Google reviews** in the hero and the Reviews header comes from the
Business Profile listing data (checked 23 Sep). It is visible text only — deliberately
*not* in schema, because Google disallows self-serving `aggregateRating` on a
`LocalBusiness`.

The five quotes are real five-star Google reviews, supplied by LSP as screenshots on
29 Sep and quoted exactly as written (including the customer's own spelling). Names are
first name + initial. They live in `REVIEWS` in `build/data.py`; the grid lays out five
as 3 + 2 centred. To swap one, edit that list — `check.py` warns if any entry is marked
`placeholder: True`.

### 4. Images — local WebP, done 2 Oct

All site images live in `assets/img/` (WebP, plus PNG for the two browser icons) (about 6.9 MB in total, served per
page at the sizes each slot needs). They are generated by `build/images.py` from the
original files in the client's Drive folders; `POOL` in `build/data.py` records each
photo's Drive file ID as provenance only.

```bash
# originals in one folder, each named <POOL key>.<ext>, e.g. resi_1.jpg, hero.webp
python3 build/images.py --src /path/to/originals
python3 build/build.py
```

What the script does: applies phone EXIF rotation, then **drops all metadata** (phone
photos carry the GPS location of customers' homes), resizes to each width the build asks
for through `P()` (never upscales), and saves WebP at quality 80. It also deletes any
WebP no longer referenced. Overrides live in `build/data.py`:

- `IMAGE_QUALITY` — the home hero is quality 68; it sits under a dark overlay and was
  890 KB at 80. Phones (640px and under) get a 900px hero (172 KB) instead of the
  1600px desktop one (586 KB).
- Header, footer and browser-tab icon use the client's own **"logo icon favicon.jpg"**
  (`logo_icon`, the round plant emblem). The
  header and footer use it in the 44px square tile; the full wordmark at that size was
  cropped to "IRO GAR / DD JOBS". Schema still uses the full wordmark.

To add or swap a photo: add its Drive ID to `POOL`, put the original in the source
folder under that key, reference it with `P("key", width)`, re-run both commands.
`check.py` fails the build if any `/assets/img/` path does not exist.

Two photos are portrait (the family photo and the sunset ride-on); the gallery tiles crop
them with `object-fit: cover`. The garden clean-up collage is square and stacked
before/after; at 1440px both halves show in its tile.

---

## SEO / GEO / AEO implemented

**On-page**
- Primary keyword in meta title, H1 and first 100 words of every money page (verified by `check.py`)
- Unique title, meta description and self-referencing canonical per page
- Clean `H1 → H2 → H3` hierarchy — no skipped levels
- 1,000+ words per service page, ~1,650 on the homepage
- All 19 suburbs in body copy, footer and schema `areaServed`
- Descriptive alt text carrying service + suburb
- Internal linking: homepage → services → siblings → home, plus breadcrumbs

**Technical**
- Extensionless URLs throughout; `sitemap.xml` (excludes `/thank-you/` and `404`) and `robots.txt`
- Zero render-blocking JS; site script is `defer`, single stylesheet
- Every image lazy-loaded with explicit `width`/`height` to hold CLS near zero
- `preconnect` to fonts; every image self-hosted as WebP (see **4. Images**)
- Responsive from 320px up; no horizontal scroll at any width

**GEO (AI / generative engines)**
- `LocalBusiness` + `HomeAndConstructionBusiness` JSON-LD with NAP, geo, hours,
  `sameAs`, `areaServed` (19 suburbs), `knowsAbout` and an `OfferCatalog`
- `Service` schema on each service page; `WebSite`, `WebPage`, `BreadcrumbList` throughout
- Consistent entity name — "Enviro Garden Care & Odd Jobs" — across site, GBP and Facebook
- The citable sentence the research specifies, marked `.speakable`, in every hero
- `robots.txt` explicitly allows GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended

**AEO (answer engines / voice)**
- `FAQPage` schema on the homepage, about, contact and all six service pages
- Questions phrased the way people say them aloud; answers 40–60 words
- `SpeakableSpecification` targeting `.speakable` and `.faq__a`

**Local**
- Full street address in the footer, contact page and schema
- Google Maps embed on home (service areas), about and contact
- Suburbs grouped as the research recommends: Coomera growth belt / Helensvale–Hope Island /
  Ormeau–Yatala acreage belt

---

## Tracking

No CRM tracking script. Leads reach GoHighLevel through Sales Brain (see Lead capture);
the chat widget is added by Sales Brain.

Still to add at launch: Google Search Console (the existing verification tag on the old
site can be reused), GA4 with call and form conversions, and Bing Webmaster Tools.

---

## Business details used

| | |
|---|---|
| Name | Enviro Garden Care & Odd Jobs |
| Owner | Shanon Hopton |
| Address | 14 Cullen Street, Pimpama QLD 4209 |
| Phone | 0407 276 574 (`+61407276574`) |
| Email | hello@envirogardencare.com.au |
| Coordinates | -27.8326247, 153.32468 |
| Google Business Profile | https://maps.app.goo.gl/Q28zDvYDuuXLZRQh9 |

Source: `build/seo-research-source.html`.
