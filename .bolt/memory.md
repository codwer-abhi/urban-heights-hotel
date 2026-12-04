# Project memory

## Product intent & audience

- Hospitality/hotel website with luxury positioning.
- Audience: prospective guests seeking a premium, personalized hospitality experience.
- Core content themes: hotel story/heritage, values, connection to its city, personalized service.

## Brand personality & voice

- Luxury, premium, refined — explicitly not cookie-cutter.
- Warm yet sophisticated; emphasis on personalized hospitality.
- Editorial storytelling tone for narrative sections (story, values, city connection).

## Visual design & UX direction

- Luxury aesthetic applied consistently across all pages, including new ones.
- Premium presentation: spacious layouts, considered spacing, refined typography.
- Responsive behavior is verified on mobile (nav + content adapt to small screens).
- Header and footer are the primary navigation surfaces; both expose top-level routes.
- Stack conventions: Tailwind CSS for styling, Lucide React for icons, JSX + React hooks.
- Use `@/` path alias for project imports instead of deep relative paths.
- Avoid extra UI theme/icon packages unless explicitly necessary.

## Decisions, constraints & rationale

- About page added as a full route, linked from both header and footer for direct access.
- About page structure: hotel story → values → city connection → personalized hospitality.
- Maintained visual continuity with the existing luxury style rather than introducing a new design language.
- Authoritative global instructions live in `.bolt/prompt` and are not duplicated here.

## Open questions & assumptions

- Assuming a single-property hotel; multi-property structure not yet specified.
- Exact brand name, city, and color/typography tokens not yet confirmed.
- Full route map and existing pages beyond About not yet documented.
- Site language TBD — user communicates in Hinglish, but production language is unconfirmed.
- Internationalization needs unconfirmed.