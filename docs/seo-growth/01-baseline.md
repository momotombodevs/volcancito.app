# SEO and ASO baseline (2026-12-06)

Phase 2 of the growth plan: where Volcancito stands today on Google, YouTube, Google Play and AI assistants in Nicaragua, and what to build next. Search queries and copy are in Spanish because that is what parents type.

Labels: **[O]** observed (source listed at the end), **[I]** inferred or estimated. Demand levels are estimates; no keyword-volume tool was available.

## What could not be measured

| Item                                                | Why                                                                                                          | How to get it                                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Google rankings and "People also ask" for Nicaragua | google.com serves a JavaScript wall to automated fetches; web search tools are US-biased and not geo-located | Search Console once the new pages exist; manual incognito searches from Nicaragua |
| Search volumes                                      | No Keyword Planner or similar access                                                                         | Google Ads Keyword Planner (free account), location Nicaragua                     |
| AI assistant visibility                             | No access to ChatGPT, Gemini or Perplexity from this environment                                             | Run the 15 questions below by hand and record the answers                         |

## Lighthouse mobile (2026-12-06)

Lighthouse 13.7.0, mobile emulation (Moto G Power, simulated slow 4G, 4x CPU slowdown), median of 3 runs. "Before" is production. "After" is the `feature/seo-intent-pages` build served locally by `wrangler dev` (same worker and headers), so its timings carry no real network latency: compare the scores, not the absolute LCP.

| Page                      | Before: perf / a11y / best practices / SEO | After: perf / a11y / best practices / SEO | After LCP | After weight |
| ------------------------- | ------------------------------------------ | ----------------------------------------- | --------- | ------------ |
| `/`                       | 99 / 96 / 92 / 100                         | 100 / 100 / 100 / 100                     | 1.0 s     | 939 KB       |
| `/ayuda/`                 | 99 / 96 / 92 / 100                         | 100 / 100 / 100 / 100                     | 1.0 s     | 101 KB       |
| `/privacidad/`            | 99 / 98 / 92 / 100                         | 100 / 100 / 100 / 100                     | 1.0 s     | 102 KB       |
| `/juegos/`                | new                                        | 100 / 100 / 100 / 100                     | 1.8 s     | 161 KB       |
| `/juegos/vocales/`        | new                                        | 100 / 100 / 100 / 100                     | 1.8 s     | 139 KB       |
| `/imprimibles/vocales/`   | new                                        | 100 / 100 / 100 / 100                     | 0.9 s     | 129 KB       |
| `/palabras-de-nicaragua/` | new                                        | 100 / 100 / 100 / 100                     | 1.9 s     | 722 KB       |
| `/guias/metodo-silabico/` | new                                        | 100 / 100 / 100 / 100                     | 1.0 s     | 108 KB       |
| `/para-maestros/`         | new                                        | 100 / 100 / 100 / 100                     | 1.0 s     | 108 KB       |

CLS was 0 on every page. One run of `/` (before) scored 81 and one of `/juegos/` (after) scored 78, both first cold runs with the same LCP as the others.

What moved the scores:

- **Accessibility.** Production links use `#0B79D0`, 4.17 to 4.37 on the cream backgrounds (AA needs 4.5). The app sync brought `#0A6FBF` (4.82 to 5.2). The legal pages jumped from `h1` to `h3`; their headings are now `h2`.
- **Best practices.** Production loads Cloudflare Web Analytics (`static.cloudflareinsights.com/beacon.min.js`), injected by the Cloudflare dashboard, and the site's CSP blocked it: a console error, and the analytics recorded nothing. Decision (2026-12-06): keep it. The CSP now allows `https://static.cloudflareinsights.com` in `script-src` (beacons go to the site's own `/cdn-cgi/rum`, already covered by `'self'`), and `/privacidad/` says the website counts visits without cookies.

## Current state

- **Site** [O]: production already links Google Play and says "Próximamente para iPhone e iPad" (PRs #17, #18). Phase 1 on `feature/seo-growth` adds the official badge, install attribution, Android-only JSON-LD with `installUrl`/`sameAs`, and the updated FAQ answer.
- **Play listing** [O]:
  - Title "Volcancito: leer y contar", category Educación, rated "Apto para todo público".
  - No rating, review or install count is visible yet; no Teacher Approved badge.
  - No "contains ads" or "in-app purchases" labels.
  - The live full description is older than `volcancito/docs/store-listing.md`: it lists fewer syllables and less of the Nicaragua content.
- **Brand** [O]:
  - "volcancito" on Play: Volcancito is #1 of 30.
  - On YouTube, "volcancito" and "volcancito app" return fireworks videos (Pirotecnia El Sol, Super Volcancito).
  - On the web, the app does not appear for its own name.
- **Generic terms on Play (gl=NI)** [O]:
  - Volcancito is not in the top 30 for "aprender a leer", "vocales" or "sílabas".
  - It is not in the 12 results returned for "aprender a contar", nor in the 10 returned for "juegos educativos niños".
  - Another app, "Leer y Contar" (`com.bergman.lerecontar`), appears in three of these searches; its name overlaps with Volcancito's subtitle.

## Competitors

| Competitor                                                                                                   | Model                                  | Spanish                                     | Weakness Volcancito can use                                        |
| ------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| Khan Academy Kids                                                                                            | Free, no ads [O]                       | Partial: Spanish books and read-aloud [O]   | Built for the US, with no Latin American reading path [I]          |
| Lingokids, ABCmouse                                                                                          | Subscription [O]                       | Teach English [O]                           | Not reading in Spanish                                             |
| Smile and Learn, Leo con Grin                                                                                | Freemium or paid full version [O]      | Spain [I]                                   | Paywall; Spain Spanish and vocabulary [I]                          |
| Silabario, MaLé, Lee Paso a Paso, "Aprender a leer con Sílabas", Didactoons                                  | Free with purchases or ads, varies [O] | Generic Latin American or Spain Spanish [I] | No local words; many carry ads [I]                                 |
| YouTube: Toy Cantando "La risa de las vocales" (~745M views, third-party estimate), El Mono Sílabo, Pinkfong | Free with ads [O]                      | Latin American [O]                          | Passive watching, ads, no practice or tracing [I]                  |
| Printables from Spain and Mexico sites, Gumroad, Hotmart, Elyex                                              | Free or paid [O]                       | Spain and Mexico [O]                        | No Nicaraguan words; many are paid or buried in ad-heavy pages [I] |

**Positioning** [I]: the only free, ad-free, offline app that teaches reading in the Spanish a Nicaraguan child hears at home (guardabarranco, sacuanjoche, gallo pinto), as practice alongside preschool and school, not a replacement for them.

## Curriculum vocabulary (for correct terms only)

- **Confirmed** [O]:
  - Nicaragua's Ministry of Education (MINED) calls preschool **Educación Inicial**, with **I, II and III nivel** for ages 3, 4 and 5; parents also say "preescolar".
  - First grade teaches reading with the **método FAS (fónico, analítico, sintético)**.
  - Official materials include "Cuaderno de Escritura", "Cuadernillo de III Nivel" (units "Las vocales", "Grafomotricidad") and "Cartillas".
- **Rule**: the site may use these terms to describe what a child is learning. It must never claim MINED alignment, endorsement or partnership, nor that the app follows the FAS method, unless that is verified and true.

## Keyword map

Pages marked _new_ are proposals for Phase 3 and need your approval.

| Intent (as parents type it)                                                   | Demand [I]                        | Web competition                                    | Target page                                                       | Play listing keyword                                |
| ----------------------------------------------------------------------------- | --------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------- |
| app para aprender a leer, app para que mi hijo aprenda a leer                 | High                              | App Store pages, YouTube listicles                 | `/` (home)                                                        | "aprender a leer" in the short and full description |
| juegos para aprender las vocales                                              | High                              | guiainfantil.com, PDFs, YouTube songs              | _new_ `/juegos/vocales/`                                          | "vocales"                                           |
| aprender el abecedario                                                        | High                              | YouTube                                            | _new_ `/juegos/abecedario/`                                       | "abecedario"                                        |
| sílabas ma me mi mo mu, método silábico                                       | Medium-high                       | Psychology blogs, Scribd, YouTube (El Mono Sílabo) | _new_ `/juegos/silabas/` plus guide "Método silábico paso a paso" | "sílabas", "ma me mi mo mu"                         |
| aprender a contar del 1 al 10, sumas para niños                               | High                              | guiainfantil.com, SEP Mexico, YouTube              | _new_ `/juegos/numeros/` (numbers, sums and subtraction together) | "números", "sumas"                                  |
| trazar letras y números, hojas de trazo                                       | Medium                            | PDFs from Spain and Mexico                         | _new_ `/juegos/trazar/` plus a tracing printable                  | "trazar letras"                                     |
| vocales para imprimir, fichas de sílabas, números para colorear               | High                              | Ad-heavy sites, paid PDFs                          | _new_ `/imprimibles/` plus one page per printable                 | —                                                   |
| juegos educativos para niños de 3 a 6 años, app educativa gratis sin anuncios | High, crowded                     | App Store, Common Sense Media                      | `/` plus _new_ `/por-edad/` (one page, not one per age)           | "gratis", "sin anuncios", "preescolar"              |
| lectoescritura preescolar, Educación Inicial                                  | Medium (teachers)                 | Theses, MINED PDFs                                 | _new_ `/para-maestros/`                                           | "preescolar"                                        |
| app educativa Nicaragua, palabras de Nicaragua, preescolar Nicaragua          | Low-medium, almost no competition | MINED PDFs; YouTube has nothing for kids           | _new_ `/palabras-de-nicaragua/`                                   | "Nicaragua", "guardabarranco"                       |
| Volcancito, Volcancito app                                                    | Brand                             | Fireworks videos on YouTube                        | `/` with "Volcancito app" in the title, plus `/prensa/`           | Title                                               |

Memoria and Oraciones have little standalone demand [I]; they go on the `/juegos/` hub, not on thin pages of their own. Nicaragua content lives on `/palabras-de-nicaragua/`, not on a duplicate `/juegos/nicaragua/` page.

## Findings, ranked by impact and effort

| #   | Finding                                                                                                                                                                                                   | Impact     | Effort      | Owner                                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------- | --------------------------------------------------------------------- |
| 1   | The Play description lacks the words parents search: "gratis", "sin internet", "preescolar", "sílabas ma me mi mo mu", the Nicaraguan words. Volcancito is outside the Play top 30 for every generic term | High       | Low         | You, in Play Console (Phase 6 copy)                                   |
| 2   | The live Play description is older than `docs/store-listing.md`                                                                                                                                           | Medium     | Low         | You, in Play Console                                                  |
| 3   | Free printables: high demand, and no app owns it                                                                                                                                                          | High       | Medium      | Site (Phase 3)                                                        |
| 4   | One home page can't rank for vowels, syllables, numbers, tracing and age-based queries                                                                                                                    | High       | Medium-high | Site (Phase 3)                                                        |
| 5   | Nicaragua queries have almost no competition                                                                                                                                                              | Medium     | Low-medium  | Site (`/palabras-de-nicaragua/`)                                      |
| 6   | Brand confusion with fireworks; no web result for "Volcancito"                                                                                                                                            | Medium     | Low         | Site title and press page; one YouTube channel with demo videos       |
| 7   | The Play listing has no ratings yet                                                                                                                                                                       | High       | Low (code)  | App: in-app review prompt in the Zona de padres (needs your approval) |
| 8   | Name overlap: "Volcancito: leer y contar" vs the app "Leer y Contar"                                                                                                                                      | Low-medium | Low         | Title test in Play Console                                            |
| 9   | Media and universities in Nicaragua are politically constrained; independent outlets work from exile, `.com.ni` domains are being blocked                                                                 | Risk       | —           | You decide each outreach target                                       |

## Proposed next phases (adjusted to the data)

1. **Phase 3, intent pages, first wave**:
   - `/juegos/` hub plus vocales, abecedario, sílabas, números and trazar.
   - `/imprimibles/` with 4 PDFs: vocales, sílabas ma-me-mi-mo-mu, trazo de letras y números, fichas de palabras de Nicaragua.
   - `/palabras-de-nicaragua/`.
   - Every page ends with the Play badge.
2. **Phase 3, second wave**: `/para-maestros/`, `/por-edad/`, `/prensa/`.
3. **Phases 4 and 5** ride along with each new page: JSON-LD, titles and descriptions, per-page OG images, and the performance check (see Lighthouse mobile above).
4. **Phase 6**: new Play copy in `volcancito/docs/` for you to paste; a review-prompt proposal for the app; iOS drafts.
5. **Phases 7 and 8**: content calendar, video scripts, the awareness plan.

## Manual steps for you now

1. **AI baseline.** Ask ChatGPT, Gemini and Perplexity these questions, in a logged-out or new chat, and note whether Volcancito appears:
   1. ¿Qué app gratis sirve para que mi hijo aprenda a leer en Nicaragua?
   2. ¿Cuál es la mejor app para aprender las vocales sin anuncios?
   3. App para enseñar a leer a un niño de 4 años en español
   4. ¿Hay alguna app educativa hecha en Nicaragua?
   5. Juegos para aprender sílabas ma me mi mo mu
   6. App para aprender a contar del 1 al 10 gratis
   7. ¿Qué app usar en preescolar para lectoescritura?
   8. App educativa para niños que funcione sin internet
   9. App para aprender a leer con palabras de Nicaragua
   10. ¿Qué es Volcancito?
   11. Alternativas gratis a Lingokids en español
   12. App para trazar letras y números para niños
   13. ¿A qué edad debe aprender a leer un niño y qué app ayuda?
   14. Juegos educativos para niños de 5 años en Android
   15. App infantil segura sin compras ni anuncios
2. **Cloudflare Web Analytics.** After the deploy, open the Web Analytics dashboard and confirm visits arrive.
3. **Volumes.** Optional: a Keyword Planner export for Nicaragua for the intents in the keyword map.

## Sources

- Play listing: https://play.google.com/store/apps/details?id=dev.momotombo.app.volcancito&hl=es_419&gl=NI
- Play searches: https://play.google.com/store/search?q=vocales&c=apps&gl=NI&hl=es_419 (and the same URL for "aprender a leer", "sílabas", "aprender a contar", "juegos educativos niños", "volcancito")
- YouTube: https://www.youtube.com/results?search_query=cancion+de+las+vocales&gl=NI&hl=es-419
- MINED Educación Inicial programs: https://www.mined.gob.ni/biblioteca/wp-content/uploads/2025/11/Programa-Regular.pdf, https://www.mined.gob.ni/biblioteca/wp-content/uploads/2025/11/D-1.1-Cuadernillo-de-III-NIVEL-Educ-Inicial.pdf
- FAS method: https://www.el19digital.com/articulos/ver/titulo:80761-docentes-protagonizan-congreso-de-continuidad-educativa, https://nicaraguaeduca.mined.gob.ni/wp-content/uploads/2022/01/Cuaderno-de-Escritura-II-EDICION.pdf
- Competitors: https://help.lingokids.com/hc/en-us/articles/115005120505, https://khankids.zendesk.com/hc/en-us/articles/8666026875163-Spanish-books-Libros-en-español, https://apps.apple.com/us/app/id932280561, https://apps.apple.com/us/app/aprender-a-leer-silabario/id1198421649
- Content that ranks: https://www.guiainfantil.com/educacion/escritura/juegos-para-ensenar-a-los-ninos-a-reconocer-y-escribir-las-vocales/, https://psicologiaymente.com/desarrollo/metodo-silabico, https://elyex.com/aprender-a-leer-nivel-1-las-vocales-pdf-para-imprimir/
- Media situation: https://rsf.org/es/nicaragua-rsf-pide-apoyo-internacional-urgente-mientras-los-medios-en-el-exilio-luchan-por-seguir, https://jx-fund.org/countries/nicaragua/
