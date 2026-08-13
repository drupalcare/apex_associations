# APEX Associations

Member organization / trade group sub-theme for [APEX](https://www.drupal.org/project/apex). Document-portal + member-news homepage with three landing layouts (resource library, event, newsletter archive). Targets professional associations, trade organizations, unions, industry groups, and alumni associations.

## Overview

apex_associations is the catalog's institutional-modern sub-theme — and the **twelfth and final** sub-theme in the v1.0 catalog. Per the [APEX Sub-Theme Catalog](../../docs/planning/APEX-SUBTHEME-CATALOG.md):

- **Audience**: professional associations, trade organizations, unions, industry groups, alumni associations
- **Visual identity**: Lora institutional serif (display, contemporary not classical) + Inter readable sans (body). Red 900 burgundy primary + Yellow 700 gold-credential accent — the classic professional-association palette.
- **Homepage archetype**: Document portal + member-news hero
- **Landing layouts**: resource library, event, newsletter archive
- **Content emphasis**: resource (member library, position papers, white papers), announcement (chapter news), event (chapter meetings, annual conference), person (board, key staff, member spotlights), service (member benefits)

## Audience

Sites where modernized member portals are competitive necessity. Reference set: ASAE, AMA, ABA, AIA, ASCE, IEEE, alumni associations, trade groups. Per Pillar 3 of the audience research: ASAE finds member portals lagging behind member expectations — Patreon-quality is the modern bar. Per Pillar 4: microcredentialing is a growing professional-development standard. apex_associations bakes both into first-class component vocabulary.

## Visual identity

| Aspect | Choice |
|---|---|
| Display font | Lora (Source Serif 4 / Charter / Georgia / Times fallback) — modern institutional serif, contemporary not classical |
| Body font | Inter (system fallback) — readable member-portal copy |
| Type scale | H1 clamp(2.25rem, 3.5vw + 1rem, 3.75rem); hero clamp(2.5rem, 4vw + 1rem, 4rem); body 16px / 1.55 line-height marketing, 1.4 in resource libraries |
| Palette | Red 900 `#7f1d1d` institutional burgundy primary + Neutral 600 `#525252` secondary + Yellow 700 `#a16207` gold-credential accent (overridable via `apex_schemes` for organization brand) |
| Density | Dense in member resources, comfortable in public marketing |
| Reading measure | 65ch (newsletter / position-paper reading) |
| Layout direction | LTR + RTL via logical properties |
| Accessibility | WCAG 2.2 AA baseline. 3px gold focus ring. 44px+ touch targets. |

## Layouts

### Homepage — Document portal + member-news hero

Region map per the catalog:

```
[apex_top_bar — member login / join / events]
[apex_header — logo + apex-associations-chapter-strip]
[apex_main_navigation — about / membership / resources / events / chapters / news]
[apex_hero — member-focused news + apex-associations-membership-cta]
[apex_content_pre — quick links (renew / events / resources)]
[apex_content — recent resources (apex-associations-resource-card grid) + upcoming events + featured member spotlight]
[apex_content_post — apex-associations-newsletter-archive teaser + advocacy / position papers]
[apex_footer — chapters + advocacy + careers + ethics]
```

### Landing layouts

| Archetype | Drupal template | Content type |
|---|---|---|
| Resource library | `views-view--apex-resources.html.twig` (template suggestion) | Views index of apex_resource |
| Event (chapter / annual) | `node--apex-event--full.html.twig` | apex_event |
| Newsletter archive | `views-view--apex-newsletter.html.twig` (template suggestion) | Views index of apex_announcement |

## SDC components

Per the catalog spec — 5 components ship with apex_associations:

- `apex-associations-membership-cta` — join / renew tier card (1-4 tiers with optional "recommended" highlight + renewal-only variant)
- `apex-associations-resource-card` — resource library card with topic tag + member-only badge + format chip + CE-credits indicator
- `apex-associations-chapter-strip` — chapter / regional-section selector for multi-chapter associations; member-hint variant suggests switch-back-home when active != home
- `apex-associations-newsletter-archive` — newsletter issue list (chronological); featured-issue variant for the latest
- `apex-associations-credential-badge` — microcredential / certification badge in pill or card sizes; supports earned + expires dates + Open-Badges-compatible badge image + Credly-style verification link

Components live in `components/<name>/` per the [sub-theme contract](../../docs/architecture/sub-theme-contract.md#sdc-components-contract).

## Demo content

apex_associations's demo content pack (`content/`) imports ~50 nodes via `drush apex:import-demo apex_associations`:

| Content type | Count |
|---|---|
| apex_resource (member library) | 20 |
| apex_announcement (chapter news) | 8 |
| apex_event (chapter meetings + annual conference) | 6 |
| apex_person (board + spotlights) | 6 |
| apex_service (member benefits) | 5 |
| apex_article (position / op-ed) | 5 |

## Installation

```bash
composer require drupal/apex_associations
drush theme:enable apex_associations
drush config:set system.theme default apex_associations
drush cr
```

The sub-theme **automatically enables every APEX module** the parent theme depends on.

To install the demo content pack:

```bash
drush apex:import-demo apex_associations   # Drush command shipped by W5 Phase A scaffolding
```

## Customization

Per the [APEX cascade-layer contract](../../docs/architecture/css-cascade-layers.md):

- **Plain CSS** in this sub-theme beats every `@layer apex.*` rule. Brand assertions (Lora + Inter pair, burgundy/gold palette, member-only-badge discipline) go here.
- **Layered CSS** (`@layer apex.base`, `@layer apex.components`, etc.) opts into a default that admin Live Editor / modules can override.

Member organizations typically swap burgundy primary for their organization color via apex_schemes (Bar Associations stay burgundy; medical associations may go navy or teal; alumni associations match their institution's brand). The Lora + Inter typography pair is the brand-defining baseline.

## Modern member-portal experience

Per Pillar 3 of the audience research: ASAE finds member portals lagging behind member expectations. Modern Patreon-quality portal is competitive necessity, not luxury. apex_associations responds with:

- **First-class member-only paywall**: `apex-associations-resource-card` + `.apex-associations-member-only-badge` make gating intentional and obvious — credentials matter.
- **Microcredential issuance**: `apex-associations-credential-badge` ships Open-Badges-compatible image prop + Credly-style verification link from day one.
- **Newsletter as flagship product**: `apex-associations-newsletter-archive` + featured-issue variant reflects the Substack-quality bar (newsletter is a product, not an afterthought).
- **CE-credits indicator**: `apex-associations-resource-card` includes `earns_ce_credits` prop for professional-development resource libraries.

## Dependencies

- Drupal core `^11.1`
- `apex_theme` (parent theme — auto-pulls every APEX module the parent depends on)

## Screenshots

_Pending Phase 5 docs polish per [W2 v1-readiness](../../docs/planning/workstreams/2-apex-v1-readiness.md)._

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## Troubleshooting

_Pending Phase 5 docs polish. For now, see [APEX-KNOWLEDGE-BASE.md](../../docs/APEX-KNOWLEDGE-BASE.md) and the [APEX briefing](../../docs/APEX-BRIEFING.md)._

## License

GPL-2.0-or-later. Part of the [APEX](https://www.drupal.org/project/apex) design system. Sub-themes are FREE per the [APEX commercial structure](../../docs/planning/workstreams/INDEX.md#commercial-structure-locked-expanded-2026-04-26).
