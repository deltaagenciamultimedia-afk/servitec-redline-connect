<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site-wide contact data, navigation, social links and the WhatsApp link builder live in `src/lib/site.ts`; never hard-code them in components (one place to update when the client changes a number or link).
- Service groups and their items live in `src/lib/catalog.ts`, and equipment groups and their photos live in `src/lib/equipment.ts`; pages only render them so the home page and detail pages stay consistent.
- Shared layout pieces (header, footer, floating WhatsApp button, page hero, closing CTA) live in `src/components/site/` and are mounted in `src/routes/__root.tsx`.
- Photos are Lovable Assets pointers in `src/assets/*.asset.json`; source photos are low resolution, so render product/service thumbnails small (about 130px or less) until the client supplies better ones.
- Scroll animations: mark an element with `data-reveal` (or `data-reveal="image"` on an `<img>`, optional `data-reveal-delay={ms}`); the single observer in `src/components/site/ScrollReveal.tsx` reveals it. Do not add per-component IntersectionObservers for reveals. Styles are gated on `html.js` so content stays visible without scripts.
- Visual language is defined once in `src/styles.css` utilities: `surface` (raised card), `lift` (hover, never on a `[data-reveal]` element), `media` (photo frame), `btn` + `btn-primary`/`btn-light`/`btn-glass`, `index-badge`, `link-arrow`, `ink-glow`/`brand-glow` (dark/red surfaces). Pages compose these plus `PageHero`, `Eyebrow`, `DarkPanel` and `ClosingCta`; do not restyle cards, buttons or heroes per page (keeps every page homogeneous).
