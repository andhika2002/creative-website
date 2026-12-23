---
version: alpha
name: H____A Creative Portfolio
description: Dark, image-led portfolio for selected creative work under the H____A brand.
x-zsd:
  profile: "0.1"
  kind: project
  source:
    method: hybrid
    paths:
      - DESIGN-BRIEF.md
      - README.md
      - public/images/project-01.jpg
      - public/images/project-02.png
      - public/images/project-03.png
    captured: 2026-12-22
  review:
    status: draft
  intent:
    audience: Visitors from the personal website, primarily recruiters.
    primary-task: Review three selected creative projects.
    character: Ominous, image-led, editorial, and high-contrast.
    density: Unresolved. The content density requires developer confirmation.
    theme: dark
    references:
      - Supplied image for project selection 01.
      - Supplied image for project selection 02.
      - Supplied image for project selection 03.
  preferences:
    must-use:
      - Use the brand name H____A exactly.
      - Present the supplied project selections.
      - Use a global dark grey and red theme.
      - Match the scanner background to the grey page surface.
      - Center the hero text over a grey and red Dither background.
      - Use WELCOME TO THE ALTERNATE PERSPECTIVE as the hero heading.
      - Keep the navigation sticky and transparent.
      - Extend Dither across the full hero viewport.
      - Remove the hero description and View selected work action.
      - Remove the end-of-selection strip and footer.
      - Use glass-like edges on project images without grey padding.
      - Remove the Contact and Connections section from all pages.
      - Use deep burgundy for atmosphere and brighter red for controls.
      - Show the three projects in the supplied circular carousel.
      - Keep direct project links available below the carousel.
      - Do not show a Work link in the navigation.
      - Link back to https://tinyurl.com/hakeem-andhika.
      - Open each project in a glass dialog with artwork beside its details.
      - Use natural scrolling with reversible fades and heading letter reveals.
      - Keep glass in the full-screen artwork viewer with wheel and pinch zoom.
      - Use the supplied React Bits Dither effect behind the hero text.
      - Show the figure-eight loading screen once per browser tab session.
      - Use a subtle, slow, non-interactive React Bits Scanner behind selected work.
      - Provide contact through hakeem_andhika@u.nus.edu.
      - Keep project details as placeholders until they are supplied.
      - Keep creative work as the main content of the site.
    must-avoid:
      - Do not invent project titles, dates, descriptions, roles, or links.
      - Do not merge this portfolio with the personal website.
      - Do not let interface decoration hide the supplied work.
      - Do not use color as the only status or interaction signal.
    preserve:
      - H____A brand name.
      - The supplied image treatments as project references.
      - hakeem_andhika@u.nus.edu as the contact address.
  implementation:
    token-source: DESIGN.md
    component-sources:
      - src/main.jsx
      - src/Dither.jsx
      - src/Scanner.jsx
      - src/CircularCarousel.jsx
      - src/ScrollMotion.jsx
      - src/ArtworkDialog.jsx
      - src/ArtworkViewer.jsx
    style-sources:
      - src/style.css
      - src/surfaces.css
      - src/Dither.css
      - src/Scanner.css
      - src/CircularCarousel.css
      - src/ScrollMotion.css
      - src/ArtworkDialog.css
      - design-tokens.css
    font-assets:
      - node_modules/@fontsource/inter/400.css
      - node_modules/@fontsource/inter/700.css
    image-assets:
      - public/images/project-01.jpg
      - public/images/project-02.png
      - public/images/project-03.png
    icon-assets: []
  unresolved:
    - Supply project titles, descriptions, dates, media, roles, and links.
    - Confirm whether to change the Contact and Personal site navigation labels.
    - Confirm whether to add a CV link for recruiters.
    - Confirm the target viewport range and responsive layout exceptions.
    - Confirm the accessibility target.
    - Confirm the content language and any additional character coverage.
  layout:
    content-max: 1280px
    viewport-min: 320px
    page-padding: "{spacing.lg}"
  breakpoints:
    md: 768px
    lg: 1200px
  motion:
    duration-fast: 120ms
    duration-base: 200ms
    duration-scroll: 600ms
    easing-standard: ease-out
    scroll-scrub-desktop: 220ms
    scroll-scrub-mobile: 180ms
    scroll-travel-desktop: 24px
    scroll-travel-mobile: 12px
    scroll-entry-ease: power3.out
    scroll-exit-ease: power2.in
    artwork-expansion: 440ms
    artwork-expansion-ease: cubic-bezier(.22,.75,.2,1)
    scroll-pinning: false
    scroll-axis: x-and-y
  accessibility:
    target-min: "{spacing.control-height}"
    focus-width: 2px
    focus-offset: 2px
    focus-color: "{colors.focus}"
colors:
  primary: "#A83232"
  on-primary: "#FFFFFF"
  focus: "#D65B5B"
  burgundy: "#501C20"
  surface: "#161616"
  on-surface: "#F4F1EA"
  surface-muted: "#242424"
  on-surface-muted: "#CCC5BB"
  outline: "#6B6B6B"
  error: "#B42318"
  on-error: "#FFFFFF"
typography:
  display-xl:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: 72px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -2px
  headline-md:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.5px
  body-md:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 1px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 64px
  control-height: 44px
  none: 0px
rounded:
  none: 0px
  sm: 2px
  md: 4px
components:
  brand-lockup:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
  nav-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
    height: "{spacing.control-height}"
  display-action:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
    height: "{spacing.control-height}"
  contact-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.sm}"
    height: "{spacing.control-height}"
  focus-indicator:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.focus}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.none}"
  project-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  project-card-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  media-frame:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.none}"
  project-detail-placeholder:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  placeholder-block:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  decorative-shape:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.none}"
---

# H____A Creative Portfolio

## Overview

This site presents three separate creative projects under H____A.
Recruiters arrive from the personal website.
Use a dark, ominous grey-and-red direction.
Keep project details as placeholders.

### Implementation

Use `DESIGN.md` as the primary token source.
Use the project image paths in `x-zsd.implementation.image-assets`.

### Navigation

Use `surface` as the global shell and `primary` as the red accent.
Scroll to the gallery.
Keep the navigation sticky with a transparent background.
Use `contact-link` for contact.
Provide a link to `https://tinyurl.com/hakeem-andhika`.
Do not add a Work navigation link.

## Colors

- `primary`: Use for the main action.
- `on-primary`: Use for text on the primary action.
- `focus`: Use for the keyboard focus outline on dark surfaces.
- `burgundy`: Use for the Dither background, not essential text or controls.
- `surface`: Use for the global page surface and project detail surface.
- `on-surface`: Use for primary text and the H____A brand mark.
- `surface-muted`: Use for placeholders and secondary media surfaces.
- `on-surface-muted`: Use for placeholder text and secondary metadata.
- `outline`: Reserve for future uses that require a measured contrast check.
- `error`: Use for errors that need user attention.
- `on-error`: Use for text on error surfaces.

Check colors over images and actual interface states separately.

## Typography

- `display-xl`: Use for major portfolio statements and project titles.
- `headline-md`: Use for section headings and project headings.
- `body-md`: Use for placeholder details, descriptions, and accessible feedback.
- `label-md`: Use for navigation, metadata, and compact action labels.

Use locally bundled Inter as the preferred font and Arial as its fallback.
Keep text selectable and allow long project titles to wrap.
Use the available regular and bold faces; do not assume other weights exist.
The content language and any additional character coverage remain unresolved.

## Layout

Center content within `x-zsd.layout.content-max`.
Use `lg` for page padding and `section` between major content groups.
Use `xl` between project media and project information.
Use `md` inside cards and `sm` between compact metadata items.
Keep the brand and navigation visible.

Do not cover project content.
Extend the Dither background across the full hero viewport.

### Responsive behavior

Fit the circular carousel to the available width.
Keep direct project links visible across viewport sizes.
Preserve the project order and reading sequence at every width.

Keep wide media in its own labeled scroll region when it cannot reflow.
Keep navigation and contact reachable at narrow widths, including between breakpoints.
Wrap long labels and placeholder text. Keep the artwork visible.
Show a clear placeholder when project content or media is missing.

## Elevation & Depth

Separate projects with spacing and image contrast.
Match the scanner section to the grey page surface.
Use glass-like image edges without grey margins.

## Shapes

- `none`: Use for the page, project cards, media frames, and navigation.
- `sm`: Use for placeholder blocks that need a visible boundary.
- `md`: Keep available for future grouped content that needs a larger radius.

## Components

### Brand lockup

Use `brand-lockup` for the exact H____A brand name.
Do not alter the underscores, capitalization, or character spacing without approval.

### Navigation link

Use `nav-link` for labeled navigation items.
Keep the focus indicator visible and keep labels short.

### Display action

Reserve `display-action` for a future approved action.
Do not show the removed hero action.

### Contact link

Use `contact-link` for recruiter contact.
Link the control to `mailto:hakeem_andhika@u.nus.edu`.
Use a visible label that names email contact.
Keyboard users can focus the link and activate it with Enter.

### Focus indicator

Use `focus-indicator` to record the focus color against the page surface.
Draw the actual outline outside the focused control.

### Project card

Use the circular carousel for the three supplied project selections.
Use placeholder titles and show each complete supplied image.
Use the orbit presentation with captions and slow automatic rotation.
Let the scroll wrapper control the carousel entrance.
Allow keyboard, pointer, and touch users to navigate the carousel.

Pause automatic rotation for reduced motion and when the pointer hovers.
Open the selected project from the carousel or its direct link.
Keep direct project links available below the carousel.
Show visible keyboard focus and activate a linked project with Enter.

### Media frame

Use `media-frame` for supplied project images.
Preserve the source crop until the developer confirms a crop rule.
Show each complete image without grey padding around it.
Use a translucent glass-like edge over the image frame.
Provide alternative text when the image communicates project content.

### Project detail placeholder

Use `project-detail-placeholder` for an unfinished project detail view.
Show artwork and placeholder details in a shared glass dialog.
Stack artwork above details on narrow screens.
Use circular previous and next controls to browse projects within the dialog.
Open artwork in a full-screen glass viewer with wheel zoom, pinch zoom, and drag navigation.

Use the circular X control or Escape to return to the details.
Show explicit placeholder labels when project information is missing.

### Placeholder block

Use `placeholder-block` when project media or copy is missing.
State what information is missing and keep the block accessible.

### Decorative shape

Use the supplied Dither effect behind the centered hero text.
Keep the effect out of the accessibility tree and away from controls.

## Do's and Don'ts

- Do keep project details as placeholders until you supply them.
- Do not add hard divider lines or the Contact and Connections section.
- Do keep the project order stable across responsive layouts.
- Do record each new visual choice in `DESIGN.md`.
- Do not merge this site with the personal website.
- Do not hide keyboard focus indicators.
- Do not use color as the only status signal.

## Motion

Use `x-zsd.motion.duration-fast` for small state changes.
Use `x-zsd.motion.duration-base` for project-card transitions.
Use a slow Dither animation behind the hero text.
Use a reversible fade on the carousel wrapper and keep its slow rotation.
Move a red segment around the figure-eight on the first-visit loading screen.
Keep diagonal Scanner lines red across selected work. Move only their brighter highlight; keep line geometry static.

Use `x-zsd.motion.artwork-expansion` for expansion and return.
Keep natural scrolling without pinned sections.
Use the desktop and mobile scrub tokens to smooth progress.
Use the corresponding travel tokens for text and carousel movement.

Keep the hero readable initially, then fade its letters upward.
Reveal the work heading through staggered line masks.
Hold text opaque centrally, then fade near the upper edge.
Reverse animations with scroll direction.

Keep the final carousel visible at the document end.
Keep navigation and focused controls visible.
Preserve scroll progress after dialog dismissal.
Use ScrollTrigger and SplitText in `src/ScrollMotion.jsx`.
Rebuild splits after font and viewport changes while preserving accessible labels.

With reduced motion, keep all content visible and decorative effects static.
Disable scroll fades, letter movement, expansion movement, and automatic carousel rotation.

## Iconography

Use the approved inline X and chevron icons for artwork controls.
Give every icon-only control an accessible name and a visible focus indicator.

## Imagery

Preserve supplied images and treat each as a separate project.

## Accessibility

Support keyboard operation and a reading order that follows the project order.
Use `x-zsd.accessibility.focus-width`, `x-zsd.accessibility.focus-offset`, and `x-zsd.accessibility.focus-color` for focus.
Keep project labels and placeholder messages available to assistive technology.

Provide text alternatives for meaningful project images.
Give the email contact link a visible label and a valid mail destination.
Check text and control contrast against the surfaces that users see.
The accessibility target remains unresolved until the developer confirms it.

### Review checks

Review the project index and each project detail state.
Review narrow layouts, long placeholder text, keyboard focus, and reduced motion.
Keep unresolved project content separate from measured interface results.
Browser checks passed at desktop and mobile widths for reverse scroll, final carousel visibility, and popup scroll restoration.
Reduced-motion checks confirmed visible content and removal of character splits.
