# Services reference and content

The Services directory extends the existing consultation catalogue. All page copy, the 48-name starting collection and the nine Ram Shalakha readings are published in Sanity. No legacy HTML, old forms, external popup pages or image maps run on the website.

The reference filenames below identify archived sources. Their project copies were removed during release cleanup; the verified private archive is documented in [backup details](migration-backup.md#release-source-cleanup--2-december-2026).

| Page | Archived reference | Treatment |
| --- | --- | --- |
| Baby Names | `reference html pages/baby-name.htm` | New searchable collection and personalised enquiry. The referenced boys’ and girls’ lists were not supplied; the owner requested a browsable collection. |
| Ram Shalakha | `reference html pages/ram-shalaka.htm` | Browser-local 225-cell chart, nine readings, keyboard controls and inline results. |
| Birth Chart Preparation | `reference html pages/birth-chart.htm` | Kundali overview, birth information, chart-format enquiries. |
| Personal Life Reading | `reference html pages/personal-consultancy.htm` | Broad personal-reading scope, linked to existing focused consultations. |
| Telephone Consultation | `reference html pages/telephonic-consultancy.htm` | Call enquiries; current duration and availability confirmed personally. |
| Weekly / Yearly Reports | `reference html pages/weekly-report.htm`, `yearly-report.htm` | Report enquiries and Moon-sign versus individual-reading context. Missing forecast pages are not invented. |
| Corporate & Professional Guidance | `reference html pages/corporate-employee-scan.htm` | Personal professional planning. Unsupported accuracy claims and astrological recruitment screening are excluded. |
| Face Reading | Owner’s requested offering | A concise enquiry-led introduction. No corresponding inner reference was supplied; no invented detailed method or image analysis. |

Other consultation references link to the existing career, child astrology, marriage/matching, travel, gemstones, Horary, Muhurata and birth-time rectification pages. Remedy/product references remain under Remedies. Historic prices and promises of appointment availability have not been published as current offers.

The remote services index could not be retrieved during implementation. The supplied local pages and the website’s existing design system guided the directory.

## Baby-name meanings

The 48 initial names use common Sanskrit-derived meanings or traditional associations, checked against 46 distinct Monier-Williams headwords in the public-domain 1899 dictionary hosted by [Cologne Digital Sanskrit Dictionaries](https://www.sanskrit-lexicon.uni-koeln.de/). Each Sanity name record includes its dictionary headword and direct reference URL. English meanings are concise editorial summaries; spellings and gender usage vary across communities.

Editors can add or update names under **Baby names collection** in Studio. Names and meanings are server-rendered; search, gender and initial filters operate on that collection in the browser. Personalised suggestions use the shared service enquiry form.

## Ram Shalakha chart and readings

The local reference contains 225 image-map destinations but lacks the chart image and nine result pages. Its destinations repeat the result identifiers `1,2,3,4,0,5,6,7,8` across the flattened chart. The traditional public-domain akshara layout was cross-checked against the displayed [Ram Shalaka chart](https://astrobix.com/RamShalaka/index?id=7&index=1). Only the traditional chart/verses are used; contemporary English translations and site assets were not copied.

`lib/ram-shalakha.ts` stores the 15-by-15 character grid and deterministic cell-to-reading mapping. Twenty-five cells map to each of nine readings. Sanity stores the nine verses, original English paraphrases and reflections under **Ram Shalakha readings**. Read-only identifiers preserve the chart mapping; array order can change without changing results. If readings are incomplete, the chart shows a temporary-unavailable message rather than an invented result.

No typed question is requested, and selections are not sent to the enquiry service or analytics. The chart makes no network requests to the reference sites. It is presented as a devotional practice, without promises of prediction accuracy.

## Enquiries and navigation

Services use the existing `/api/enquiries/` endpoint with `type=service` and a validated Sanity offering identifier. The public offering name and canonical source page are forwarded to Formspree. WhatsApp links carry only the public offering name and URL. The navigation item is managed in **Website settings**.
