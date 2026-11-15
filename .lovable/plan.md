# Malbun prelaunch fields: read-only assessment (no changes made)

## Short answer
Every field you asked about exists in Admin and is exported. "Gemischt" for Snowboard Anfänger is saved and published as `audience: "mixed"`. So the Onepager problem is not in Admin. The likely cause is on the Onepager side: it either ignores `mixed` or hides products that have no schedule. The remaining gaps are values nobody has filled in yet. No field is missing or hidden.

## Where things are edited (Einstellungen → Produkte → Produkt bearbeiten)
| Need | UI label | Stored in |
|---|---|---|
| Audience | Zielgruppe (Kinder/Erwachsene/Gemischt/Nicht klassifiziert) | products.audience |
| Min/max age | Mindestalter / Höchstalter | products.min_age / max_age |
| Weekly cadence + weekdays | Angebotstermine = "Wöchentliche Wochentage" → Wochentage | product_public_offerings.schedule_kind=weekly, weekdays (1=Mo…7=So) |
| Dated Saturday series | Angebotstermine = "Datierte Serien" (group only) | product_public_offerings.series + weekdays |
| Time blocks 14–16 | Zeitblock n (hidden for flexible private) | product_public_offerings.time_blocks |
| "Individuell täglich buchbar" | Text auf Website (optional) | product_public_offerings.display_schedule_text |
| Website visibility | Auf Website anzeigen | products.show_on_website |

Operational fields live in `products`. Website-only metadata lives in `product_public_offerings`. There is no override layer: the exporter copies both directly.

## Current values (active, current season, show_on_website = true)
| Product (id) | audience | age | schedule | blocks | text | series |
|---|---|---|---|---|---|---|
| Gruppenkurs Ski Kinder & SSL `1200f016-…` | kids | –/16 | weekly Mo–Fr | 10–12, 14–16 | Wöchentlich | – |
| Windel-Wedelkurs `6edc13ea-…` | kids | 3/6 | weekly Mo,Di,Mi | 10–12 | Wöchentlich | – |
| Samstagskurs Ski `8657e2e8-…` | kids | 6/16 | weekly Sa | 10–12, 14–16 | Immer samstags | Kurs 1 09.01–06.02.27, Kurs 2 20.02–20.03.27 |
| Privatunterricht Ski `3646f155-…` | mixed | 3/– | flexible_private | – | Individuell buchbar | – |
| Gruppenkurs Snowboard Anfänger `ab4e4941-…` | **mixed** | –/16 | **no schedule saved** | – | – | – |
| Gruppenkurs Snowboard Fortgeschrittene `faa42398-…` | kids | 8/16 | weekly So | 14–16 | Immer Sonntags | – |
| Samstagskurs Snowboard Anfänger `f8a69024-…` | mixed | –/16 | **no schedule saved** | – | – | **none** |
| Privatunterricht Snowboard `0e8e8669-…` | mixed | –/– | **no schedule saved** | – | – | – |

These products are also published: Carving Mixed (Mi 14–16) and Carving Ladies. Carving Ladies has weekdays {3,7} but its text says "Immer Sonntags", so the two don't match.

## Diagnosis
- Audience: the value is saved (ProductFormModal.tsx lines 70, 160, 217) and exported unchanged (`get-website-products/index.ts` lines 29, 77). Not a Core problem.
- Not filled in: there is no schedule for Snowboard Anfänger, the Snowboard Saturday course or private snowboard. The Saturday snowboard course has no series matching Ski. Private ski has "Individuell buchbar", not "Individuell täglich buchbar". Private snowboard has no text at all. Products without a schedule are exported with `public_offering: null`, which the Onepager may skip.
- Hidden by design: the "Zeitblock" fields are hidden for "Flexible Privatstunden" (ProductPublicOfferingEditor.tsx line 95). That is fine for private lessons.
- Ignored by the exporter: none of these fields. It does not query fields like `description`, and it always sends `subtitle`, `requirement`, `meta` and `notes` empty.

## What I could not check
- The Onepager code and how it filters products are in a separate project. I did not inspect them.
- I did not compare the deployed version of `get-website-products` with the source.
- I did not open the Admin in a browser. The UI details come from the source code.

## Suggested next steps (not authorised yet)
1. In Admin, office enters the missing schedules and texts for the three snowboard products. Optionally also change the private ski text and fix the Carving Ladies weekdays. These are data entries, not code changes.
2. In the Onepager chat, check how `audience` and `public_offering: null` are handled.
