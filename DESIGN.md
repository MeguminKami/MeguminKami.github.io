---
name: "João Ferreira Portfolio"
description: "An engineering exhibition catalogue of working projects"
colors:
  bg: "#211d28"
  bg-alt: "#2a2433"
  surface: "#2c2635"
  surface-2: "#342d3f"
  text: "#f3eee8"
  text-muted: "#c1b6ca"
  border: "#51465d"
  chip-bg: "#3b3149"
  purple: "#7d5ba6"
  peach: "#edc8b3"
  sand: "#e7dece"
  green: "#90ae6a"
  red: "#ad6c70"
  accent-blue: "#c4a8e4"
  success: "#b1cc91"
  warning: "#e4c08b"
  error: "#e7a5a9"
  info: "#c4a8e4"
  light-bg: "#f6f3ef"
  light-bg-alt: "#eee8f2"
  light-surface: "#fffdfa"
  light-surface-2: "#ece5dc"
  light-text: "#302638"
  light-text-muted: "#665c6c"
  light-border: "#d7ced8"
  light-chip-bg: "#e9e1ef"
  light-accent-blue: "#735093"
  light-success: "#435c2e"
  light-warning: "#765520"
  light-error: "#954a50"
  light-info: "#735093"
  white: "#fff"
  purple-hover: "#68458e"
  stage-secondary: "#f1e7fa"
  artifact-paper: "#eee5da"
  artifact-caption: "#594b63"
  cover-lilac: "#e6deed"
  cover-peach: "#e4c9bd"
  cover-green: "#dce3d3"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(44px, 5.6vw, 80px)"
    fontWeight: 550
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(32px, 3.5vw, 48px)"
    fontWeight: 550
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(20px, 2vw, 26px)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  case-study-heading:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(26px, 2.5vw, 36px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "14px"
    lineHeight: 1.75
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "12px"
    lineHeight: 1.65
rounded:
  sm: "8px"
  default: "12px"
  lg: "16px"
  cover: "14px"
  pill: "24px"
spacing:
  gap-sm: "12px"
  gap: "16px"
  gap-lg: "24px"
  section: "80px"
  library-top: "96px"
  mobile-gutter: "20px"
components:
  button-primary:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.purple-hover}"
  button-secondary:
    textColor: "{colors.accent-blue}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  search:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    padding: "10px 12px 10px 42px"
  filter-active:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  project-cover:
    backgroundColor: "{colors.sand}"
    rounded: "{rounded.cover}"
    padding: "32px"
  case-study-section:
    textColor: "{colors.text}"
    padding: "48px 0"
    rounded: "0"
  navigation:
    textColor: "{colors.text}"
    height: "104px"
  feature-stage:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: João Ferreira Portfolio

## Overview

**Creative North Star: "Engineering exhibition catalogue"**

An engineering exhibition catalogue places working artifacts ahead of self-description. The atmosphere is calm, precise and approachable: oversized Manrope typography, a muted purple display plinth, and an open shelf of project evidence.

This documents the current code-led build, not an approved visual comp. The homepage and existing case studies share chrome, palette and controls; project content and embedded demos retain their factual identity.

**Key Characteristics:**

- Real screenshots and diagrams as evidence.
- Warm material colours with restrained status accents.
- Open cards, clear hierarchy and a growing searchable library.

## Colors

Muted purple is the display-plinth and solid-action colour. Peach and sand warm the real artifact plates; green is a small status cue. Light and dark themes change neutral surfaces, text and actionable purple, while the core material palette stays constant.

Primary uses `purple`; actionable text and focus use `accent-blue` (a retained compatibility name for lavender/purple, not a new blue). Secondary materials are `peach` and `sand`; tertiary `green` supports status. Neutral roles are `bg`, `bg-alt`, `surface`, `surface-2`, `text`, `text-muted`, `border` and `chip-bg`; `light-` entries capture their light-theme overrides. `success`, `warning`, `error` and `info` are theme-aware feedback colours. `red` marks incomplete work. Artifact and cover tokens record existing literal plate colours, not additional brand accents.

Compatibility aliases for former cyan, teal, gradient and glow names remain in CSS; they resolve to this palette or transparency. Do not treat their names as permission to introduce more hues.

## Typography

Self-hosted variable Manrope (200-800), with sans-serif fallback, is the sole interface family. The display is normally a large two-line statement; preserve natural wrapping on small screens. Desktop display, section title and card title roles are in frontmatter. Supporting prose varies from 13-16px, with 1.65-1.8 leading; metadata is usually 11-13px. Do not flatten these roles into one body size.

At 1100px the display becomes 5.4vw; at 800px it becomes clamp(40px,7vw,64px); at 600px it becomes clamp(36px,9vw,54px) with 1.12 leading. Body text remains readable rather than shrinking to fit.

## Layout

The shared `.wrap` is capped at 1440px with fluid horizontal padding clamp(24px,5.55vw,80px), switching to 20px at 600px. Sections use 80px spacing (48px on mobile); the project library starts with 96px top padding, reducing to 64px on mobile.

Desktop introduction: flexible statement plus a 286px summary column. The purple stage uses a 31% copy column and flexible futuristic thesis-capability diagram. Desktop stage height ranges from 320px to 390px; at 600px it stacks and removes those limits. The hero has a viewport-based minimum, not a forced fixed height; the 1600px rule sets its minimum to 796px.

Library: three equal columns above 1100px, two from 601px through 1100px and one through 600px, with 24px gaps. Covers are 1.65 aspect ratio. Thumbnails fill the image area edge to edge using object-fit: cover, with no inset padding. The library grows with its dataset. Search/filter tools wrap at 1100px. At 800px the intro, heading and about section stack; at 700px navigation collapses to a menu and the footer stacks; at 359px the secondary brand headline hides. Case-study internals retain additional local breakpoints; these are not a new universal scale. Case-study articles use full-width content and zero gaps between outer sections. Each section has a top rule and 48px vertical padding, reduced to 32px at 600px; direct section prose is capped at 80ch. All case-study project headers use a single flexible text column. Their `.projectHeroMedia` is hidden, removing decorative generated badges from the visual opening while retaining actual evidence within the article.

## Elevation & Depth

Use tonal surfaces, spacing and fine borders for structure. Open project cards have no enclosing panel shadow. Case-study outer sections are transparent, square-edged and separated by top rules, without enclosing card borders or shadows. Nested diagrams, UI demonstrations and useful internal cards remain intact; intro spotlights use `surface-2` without shadows. The portfolio overrides section and modal shadows to none, removes decorative story overlays and disables background glows. Shared ambient shadow variables remain for existing supporting components; their existence is not a mandate to add lifted cards. Dialog backdrops use a plain translucent dark overlay without blur.

## Shapes

Primary controls have 8px corners; standard panels 12px; large stages/about/error/empty panels 16px; project covers 14px. Filter capsules use 24px radii, icon controls are circular, and small status dots are circular. Screenshot windows use 10px frames and 4-5px inner image corners. Keep these distinctions rather than rounding every object alike.

## Components

- **Navigation:** compact purple `jf.` mark, name and subtitle, quiet text links, 44px circular theme/menu controls. Desktop header minimum 104px; mobile 88px. Expanded mobile links have 56px targets.
- **Buttons:** 44px minimum height, 14px/650 labels, 10px 20px padding. Primary and quaternary are solid purple; secondary and tertiary use an accent outline. Small buttons use 13px text and 8px 14px padding without losing the target minimum.
- **Search and filters:** labelled 46px search field, 8px corners and inset search icon. Category capsules use 44px targets, 13px/650 text and a solid purple selected state. Native status select has a bottom rule. Keep category, search, result count and project status visible and meaningful.
- **Project card:** original edge-to-edge thumbnail; solid category badge and text status; linked title; 16px description; two capability highlights; technology tags; visible update date and direct View project link. Purple, green, peach and sand accents are assigned in project data and remain stable during filtering. A thin border, 4px colour rule and restrained tinted body make each card a coherent unit. Shared hover lift and thumbnail zoom respect reduced motion. No preview dialogs.
- **Identity:** all ten case-study pages use the shared `/assets/site/mark.svg` favicon, matching the portfolio signature.
- **Case-study sections:** full-width, top-ruled editorial sections with clamp(26px,2.5vw,36px)/600 headings and 24px heading spacing. Section icons are visible, restored at the owner?s request; intro/story eyebrows remain hidden. Footer links use their original LinkedIn, GitHub, email and YouTube icons. Keep informative diagrams and inner UI cards. The outer section treatment does not apply to every nested card.
- **Feature stage:** purple plinth with readable white copy and an actual simulation UI on a sand window. The h2 leads the copy; thesis/year metadata follows below, then the description and case-study action. On desktop the window aspect is 2.5; mobile 1.9. Its image responds with a restrained 1.02 scale.
- **Footer:** large contact invitation, existing email/profile links, directory, signature and back-to-top control. It shares the same theme and stacks on mobile.
- **Preview dialog:** plain dark backdrop, contained image up to 55vh, 32px internal spacing (24px mobile), 44px close control. Keep keyboard dismissal and focus return functional.

Accessibility: retain the skip link, explicit search label, semantic controls and visible focus. Global focus uses 2px actionable-purple outline with 5px offset (links 4px); do not remove it. Colour alone must not convey status. Touch controls generally maintain 44px minimums. These are implementation guardrails, not a claim of a complete accessibility audit.

Motion: one hero entrance, subtle pointer feedback and image zooms; no scroll effect may conceal library or background content. Shared timings are 150ms hover-in, 120ms hover-out, 90ms press and 600ms image response, using cubic-bezier(.2,.8,.2,1). Hero text entrance uses 700ms and cubic-bezier(.22,1,.36,1), with a safety completion. Pointer lifts are gated to fine pointers. Reduced-motion mode removes displacement/scaling, collapses animations and disables smooth scrolling. Do not infer motion from unused generic selectors.

## Do's and Don'ts

### Do

- Do use the shared theme tokens and self-hosted Manrope.
- Do preserve real project evidence, routes, statuses and contact details.
- Do keep the project library content-driven as projects are added.
- Do preserve visible keyboard focus, readable content and reduced-motion behaviour.

### Don't

- Don't invent clients, results, metrics, employment or testimonials.
- Don't replace the owner?s chosen thumbnails or hide section/social icons without a request.
- Don't reintroduce the removed line-carries-colour scroll effect that hid content.
- Don't impose arbitrary fixed one-screen heights on the growing project library.

## Thesis feature diagram

The homepage feature uses a responsive HTML/CSS and inline-SVG diagram, replacing the assembly-line screenshot. Production flows, measured timings, people and machines feed a simulation engine; throughput, cycle time, utilization and costs are its outputs. The dark purple circuit panel uses existing lavender and green accents. The diagram stacks vertically on mobile and has a complete accessible description. It illustrates capabilities, not live metrics. Source: `styles/components/thesis-diagram.css`.

## Vivid project cards

Cards use a thin palette-coloured outline and a surface mixed with 10% of the project accent. Original thumbnails fill their 1.65 image frame. A four-pixel colour rule separates artwork from the padded body. Solid category badges, two capability highlights on a 20% accent field, technology tags, visible update dates and a direct View project link establish the hierarchy. Accent is explicit project data (purple, green, peach or sand), so filtering does not change a project?s colour. The shared motion layer supplies the two-pixel hover lift and thumbnail zoom; reduced motion remains respected. Card descriptions are 16px; capability lines are 14px; body padding is 28px desktop and 24px mobile. There are no preview dialogs.

## Technology identity

Purple remains the portfolio identity. Real technology marks retain their source colours. Cards derive their accent from `primaryTechnology`, rather than arbitrary alternating fills: Python blue, C/C++ blue, Arduino turquoise and PHP lavender. Shared full-colour icons appear in the card badge, all technology tags, filters, About skills and a new technology row on individual project pages. Concepts without a supported brand mark use a distinct Lucide pictogram, never an invented company logo. Icons have a small white backing to stay legible in both themes; combined language labels show both marks. The 3/2/1 responsive grid, original edge-to-edge thumbnails, capability highlights and direct case-study links remain the card system. Runtime symbols use local transparent PNGs; original vector sources and licence provenance remain in `assets/icons/icons-credits.json`.


## Project reading flow and complete rows

Individual case studies lead from the overview and personal context into the demo, interface or results, then capabilities, implementation and project resources. Long pages include an On this page navigation whose anchor order follows the actual document order. Original section content, working demos and project links are retained.

Editorial repeated groups use `data-balanced-grid`. The shared reader layout selects the largest available divisor of the item count, within the group maximum: six cards use three or two columns, four use two, and three collapse directly to one when three no longer fit. Four quick facts support four/two/one. Five sequential steps support a single ordered column on small screens. Game boards, simulator matrices and heterogeneous diagrams keep their authored layouts. The homepage retains the previously requested three-column project catalogue.

Terminal Games separates its four implementations from shared input infrastructure. Sopa places the LaTeX composer with print output, leaving four core generator mechanisms. Static explanatory cards do not lift on hover. Interface labels align at the bottom of their card bodies.

All technology, concept, section, navigation and social symbols are PNG assets. Official technology marks keep their original colours; generic concepts use consistent purple Lucide glyphs. Combined C/C++ and HTML/CSS labels retain both marks. Sources and raster derivatives are recorded in the icon credits. The jf. identity remains intact, including a PNG favicon. Geometric thesis diagram linework remains vector artwork.
