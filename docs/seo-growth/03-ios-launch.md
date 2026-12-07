# App Store launch (Phase 6)

Drafts and checklists for the iPhone and iPad release, ready for the day the App Store id exists. Nothing here is submitted; you apply it in App Store Connect and ask for the site change when the app is approved. Store copy is in Spanish; the analysis is in English.

Labels: **[O]** observed (file or page named), **[I]** inferred or estimated. Character counts are Python `len()` on the exact text; byte counts are UTF-8, because Apple's keyword field is often described as limited to 100 bytes rather than 100 characters (accented letters take 2 bytes). Every keyword option below fits both readings.

## What Apple indexes

Name, subtitle and the hidden keyword field are indexed for search; the long description is not, and promotional text does not affect search [I, ASO references in the marketing skill]. Apple indexes each word once across name, subtitle and keywords, so a word that is already in the name or subtitle is wasted in the keyword field.

## Localization

`store-listing.md` writes the iOS copy for Spanish (Mexico) [O], since App Store Connect has no `es-419` locale. Which localizations the Nicaragua storefront indexes was not verified [I]. Some ASO practitioners also fill the English (U.S.) localization with extra Spanish keywords when a storefront indexes both; check Apple's storefront-to-localization table before relying on that, and never put English copy on a listing meant for Nicaraguan parents.

## Name and subtitle (30 each)

Pick the name to match the Play decision in `02-play-aso.md`, or keep the names different on purpose.

| Option | Name                          | Chars | Subtitle                     | Chars |
| ------ | ----------------------------- | ----- | ---------------------------- | ----- |
| A      | `Volcancito: leer y contar`   | 25    | `Vocales, sílabas y números` | 26    |
| B      | `Volcancito: aprender a leer` | 27    | `Vocales, sílabas y números` | 26    |

The current draft subtitle is `Letras, sílabas y números` (25) [O]. "Vocales" replaces "Letras" because it is what parents search (keyword map, `01-baseline.md`) [I]; "letras" moves into the keyword field.

**Recommendation:** use the same name as Play. If Play moves to B, use B here too; one name across stores, site and press is easier to remember and to cite [I].

## Keywords (100)

Comma-separated, no spaces, no word from the chosen name or subtitle, no competitor names (guideline 2.3.7 forbids them) [O].

| For name | Keywords                                                                                             | Chars | Bytes |
| -------- | ---------------------------------------------------------------------------------------------------- | ----- | ----- |
| A        | `aprender,abecedario,letras,sumas,restas,trazar,preescolar,lectura,niños,nicaragua,juegos,silabario` | 98    | 99    |
| B        | `abecedario,letras,contar,sumas,restas,trazar,preescolar,lectura,niños,nicaragua,juegos,silabario`   | 96    | 97    |

Why each word earns its bytes [I]:

- `abecedario`, `letras`, `lectura`, `silabario`: the reading intents in the keyword map that the subtitle does not cover. "Silabario" is a common generic term for syllable primers; it is also part of some competitors' app names, which is fine because it is a generic word, not a brand.
- `sumas`, `restas`, `contar` (or `aprender`): the numbers side.
- `trazar`: the tracing intent ("trazar letras y números").
- `preescolar`: what parents and MINED call the level (Educación Inicial) [O, baseline].
- `niños`: allowed because the app goes in the Kids Category (guideline 2.3.8 reserves "for kids" language for that category) [O].
- `nicaragua`: low competition and the positioning (keyword map row "app educativa Nicaragua").
- `juegos`: pairs with every other word ("juegos de sílabas", "juegos preescolar").

Words left out: `gratis` (price words are a review risk in metadata [I]), `abc` (short and ambiguous), `kinder` (did not fit; swap it in for `juegos` if Search Ads data later shows demand [I]).

## Promotional text (170)

Can be changed without a new build [I]. Draft (158 characters):

```text
Tu hijo aprende vocales, sílabas, números y trazos con palabras de Nicaragua. Gratis, sin anuncios y con una Zona de padres para elegir cuánto juega cada día.
```

Rotate it for moments in the calendar, for example back to school in late January (`04-content-calendar.md`).

## Description

Not indexed, so it is written for the parent deciding. It is the Play text from `02-play-aso.md` with two iOS edits: the offline line and the progress line say "iPhone o iPad" instead of "teléfono". 2,557 characters (limit 4,000):

```text
Volcancito ayuda a niñas y niños de 3 a 8 años a aprender a leer y contar jugando, con palabras que oyen en casa: guardabarranco, sacuanjoche, gallo pinto. Es gratis, sin anuncios y sin compras dentro de la app.

Cada día tu hijo juega un nivel corto en su camino y gana estrellas y stickers. Una voz en español le lee cada instrucción, así que puede empezar antes de saber leer.

QUÉ APRENDE TU HIJO
• Vocales: a, e, i, o, u, con palabras y dibujos como abeja, elefante, iguana, oso y uva.
• Abecedario completo: escucha una palabra y toca su dibujo.
• Sílabas: ma me mi mo mu, pa pe pi po pu, sa se si so su y muchas más, con m, p, s, l, t, n, d, r, c, g, j, v, b, f, ch, ll y ñ. Completa palabras como va-ca.
• Oraciones cortas para leer y ordenar, como «el guardabarranco canta» o «mamá hace gallo pinto rico».
• Números: contar del 1 al 20.
• Sumas y restas hasta 10, con dibujos para contar.
• Trazar letras y números con el dedo: todo el abecedario y los números del 1 al 9.
• Un juego de memoria.

MI NICARAGUA
Tu hijo aprende palabras de Nicaragua con tarjetas de animales, plantas, comidas, lugares y tradiciones del país: el guardabarranco, el sacuanjoche, el madroño, el mono congo, el garrobo, la tortuga paslama, la lapa roja, el perezoso, el jaguar, el tucán, el malinche, el cacao, el gallo pinto, el quesillo, el nacatamal, el volcán Momotombo, el lago Xolotlán, Ometepe, el Güegüense y la marimba.

EN CASA, JUNTO CON EL PREESCOLAR
Volcancito sirve para que tu hijo practique en casa mientras aprende a leer en preescolar o en primer grado: vocales, sílabas, trazos y números. Es práctica extra: no reemplaza la escuela ni a su maestra o maestro.

FUNCIONA SIN INTERNET
Los juegos que ya están en el iPhone o iPad se juegan sin internet. Para crear la cuenta sí necesitas conexión.

ZONA DE PADRES
Está protegida con una pregunta de multiplicar para adultos. Ahí eliges el límite diario (15, 30 o 45 minutos, o sin límite), la hora de descanso, la voz, los sonidos y cuántas preguntas tiene cada ronda. También ves cuánto juega cada niño y qué le cuesta un poco, para practicarlo.

PRIVACIDAD
• Gratis, sin anuncios y sin compras dentro de la app.
• Sin rastreo ni publicidad.
• La cuenta es del adulto y se crea con Apple o Google. Los niños no necesitan correo ni contraseña.
• Cada niño tiene su propio perfil. El progreso se guarda en la cuenta familiar, así que no se pierde al cambiar de iPhone o iPad.
• Puedes borrar la cuenta y todos sus datos desde la Zona de padres.

Hecho por Momotombo Devs. Más información en volcancito.app.
```

What's New for 1.0: keep the text in `store-listing.md` [O].

## Kids Category checklist

Requirements quoted from App Review Guidelines 1.3 and 5.1.4 and Apple's Kids apps page [O]; status comes from `store-listing.md` and the app repo.

| Requirement                                                                                                        | Status                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Links out, purchases and other distractions only behind a parental gate (adult-level task, such as a math problem) | Gate with a multiplication question; covers Zona de padres, "Dar más tiempo" and every external link; 3 wrong answers lock it for 30 s [O, App Review notes] |
| No third-party advertising                                                                                         | None [O, `store-listing.md`]                                                                                                                                 |
| No third-party analytics (narrow exceptions only)                                                                  | None declared [O, `store-listing.md`]. Re-check before every release that adds a package                                                                     |
| No personal or device information sent to third parties, even in adult sections, without parental consent          | The backend is Supabase, acting for Momotombo Devs [O, `volcancito/src/auth.ts`]. Confirm the privacy policy names it as a processor [I]                     |
| Privacy policy                                                                                                     | `https://volcancito.app/privacidad` [O]                                                                                                                      |
| Age rating                                                                                                         | Answer the questionnaire honestly; the content (no violence, no chat, no purchases) should land on the lowest rating, which the Kids Category expects [I]    |
| Pre-literate children are told to fetch an adult                                                                   | Apple suggests a voice prompt at the gate [O, Kids apps page]. Check the gate screen speaks; the app already voices every instruction [O]                    |

Review risks to check before submitting [I]:

1. **Google sign-in opens a browser session.** Google sign-in goes through Supabase OAuth with `expo-web-browser` (`openAuthSessionAsync`) [O, `src/auth.ts`]; Apple sign-in is native on iOS [O]. The sign-in screens are for adults, but a reviewer may treat a browser sheet as a link out. Make sure the account screen sits behind the adult gate or is clearly an adult setup step (`src/app/(auth)/account.tsx` references the gate [O]; I did not read how), and say so in the App Review notes.
2. **Required sign-in.** Guideline 5.1.1(v) asks apps without significant account-based features to work without login. Volcancito's family account syncs child profiles and progress across devices [O], which is an account-based feature; state that in the review notes, as the current notes already partly do.
3. **Review prompts.** Apple's Kids pages say nothing about rating prompts [O]. Keep any `requestReview` call inside the Zona de padres, behind the gate, as in the Play plan in `02-play-aso.md`.

### Age band: 5 and under, or 6 to 8

Apple asks for one band: 5 and under, 6 to 8, or 9 to 11 [O]. Volcancito covers 3 to 8, so no band fits exactly.

**Recommendation: 5 and under** [I], because:

- The path starts with vowels and the alphabet [O, screenshots], which is preschool content (Educación Inicial is ages 3 to 5 [O, baseline]).
- The highest-demand intents in the keyword map are vowels, alphabet and counting, which are preschool needs.
- A parent of a 7-year-old still finds the app through search, and the first line of the description says "de 3 a 8 años".

The case for 6 to 8: syllables, sentences and sums are first-grade work, where the reading method is taught [O, baseline]. If parents' reviews or support emails (never child data) show the app is mostly used by first graders, switch. Whether the band can be changed in a later version was not verified [I].

Apple also says that once parents expect Kids Category behaviour, the app must keep meeting the rules even if you later leave the category [O]. Leaving is not a cheap exit.

## Screenshots

Sizes from `store-listing.md` [O]: iPhone 6.9" at 1320×2868 and iPad 13" at 2064×2752, six of each today. The app supports tablets (`supportsTablet: true` [O, `app.json`]), so iPad screenshots are required.

1. **Replace the iPad set with real iPad captures before submitting.** Today it reuses the Android captures on the app background [O]. Apple expects screenshots that show the app in use on the device [I]; a phone UI centred on an iPad canvas is a rejection risk and looks small to an iPad parent.
2. **Capture from a signed-in test account** on the simulators, with a fictional child name (the Android home capture shows "Manuel" [O]).
3. **Use the same eight screens and captions as Play** (`02-play-aso.md`), in the same order. The first three matter most: most visitors never scroll past them [I, ASO references]. Apple may read caption text for search [I, ASO references; not confirmed by Apple docs I read], which is another reason to keep the words parents search ("sílabas", "sumas y restas", "trazar") in the captions.
4. **Up to 10 per device.** Eight is enough.
5. **App preview video (optional):** 15 to 30 seconds, captured from the app itself, same storyboard as the Play promo video without the "Google Play" end card.

## Smart App Banner (when the App Store id exists)

Safari on iPhone and iPad shows an install or open banner when a page carries this tag [I, Apple docs page did not render; verify the syntax there]:

```html
<meta name="apple-itunes-app" content="app-id=APP_STORE_ID" />
```

Plan for the site (code change for the main session, not written here):

- Render the tag in the shared page `<head>` only when `stores.appStore.live` is true, reading the numeric id from `stores.appStore.url`. No hand-written id anywhere else.
- Leave out `app-argument` until universal links exist; without them there is nothing for the app to open.
- Desktop and non-Safari browsers ignore the tag [I]; the badges stay the primary path.

## Universal links (`apple-app-site-association`)

Universal links open `https://volcancito.app/...` in the app instead of Safari. They need:

1. A JSON file at `https://volcancito.app/.well-known/apple-app-site-association` (no extension), served over HTTPS with `Content-Type: application/json` and no redirect. The Worker only redirects the alias hosts and plain HTTP [O, `src/worker/redirect.ts`], so the canonical URL would be served directly; add a `public/_headers` rule for the content type, because an extensionless file would otherwise get a generic type [I].
2. The app's Team ID and bundle id in the file (`TEAMID.dev.momotombo.app.volcancito`), limited to explicit paths such as `/abrir/*`, never `/*`, so parent pages keep opening in Safari.
3. `associatedDomains: ["applinks:volcancito.app"]` in the iOS section of `volcancito/app.json`; today there is none [O].

Same judgement as Android App Links in `02-play-aso.md`: only worth it once the app has routes worth linking. Do both platforms together or neither.

## Launch-day checklist

### Before the day

1. [ ] App approved in the Kids Category with the chosen age band.
2. [ ] Name, subtitle, keywords, promotional text and description pasted; real iPad screenshots uploaded.
3. [ ] Release set to manual, so you choose the hour (you).
4. [ ] Apple's official "Download on the App Store" badge in Spanish downloaded from Apple's marketing guidelines page (https://developer.apple.com/app-store/marketing/guidelines/). Use it unmodified, at the same height as the Google Play badge, with its clear space. Note the exact Spanish wording on the badge for the alt text.
5. [ ] Wave 2 texts ready (`05-awareness-plan.md`).

### Site change, same hour the app goes live (main session or you, then you deploy)

1. [ ] Add the badge file to `src/assets/badges/` and an `appStore` entry to the `badges` map in `src/components/StoreBadges.astro`. **The build fails without it**: the component throws "is live but has no official badge" for any live store without a badge [O].
2. [ ] In `src/lib/stores.ts` set `appStore` to `live: true` with `url: 'https://apps.apple.com/app/idAPP_STORE_ID'`. Everything derived from it updates on its own [O]: the coming-soon notice disappears, the FAQ device answer (`content.ts`), JSON-LD operating systems and install URLs (`schema.ts`), `llms.txt` (`llms.ts`), the footer trademark line (`SiteFooter.astro`), the printables (`printables.ts`) and the home page.
3. [ ] Update the first block of `src/lib/stores.test.ts` ("store availability today"): it asserts the Android-only state and will fail [O]. The "when the App Store goes live" block already describes the new state.
4. [ ] Add the Smart App Banner tag (plan above).
5. [ ] Optional: App Store campaign links (`pt` provider token and `ct` campaign on the URL) so App Analytics can attribute site installs the way the Play `referrer` does. Today `installUrl` leaves App Store links untouched on purpose and a test asserts it [O]; changing that is a small code and test change.
6. [ ] Search the site for hand-written "Próximamente", "iPhone" and "iPad" copy outside `stores.ts` and update it.
7. [ ] `pnpm run verify`, then `pnpm run deploy` (build, `wrangler deploy`, then IndexNow) [O, `package.json`].

### After the deploy

1. [ ] Open the home page on an iPhone: badge links to the listing, banner shows, no "Próximamente".
2. [ ] Validate the JSON-LD with Google's Rich Results Test; resubmit the sitemap in Search Console and Bing Webmaster Tools.
3. [ ] Send Wave 2 messages (`05-awareness-plan.md`); print the iOS version of the QR poster, since posters already on walls only point to Google Play.
4. [ ] Copy the final App Store text back into `volcancito/docs/store-listing.md` and run `docs/check-store-listing.py` there.

## Sources

- App Review Guidelines (1.3, 2.3.7, 2.3.8, 5.1.4): https://developer.apple.com/app-store/review/guidelines/
- Kids apps (age bands, parental gates): https://developer.apple.com/app-store/kids-apps/
- Smart App Banners: https://developer.apple.com/documentation/webkit/promoting-apps-with-smart-app-banners
- Site and app files: `src/lib/stores.ts`, `src/lib/stores.test.ts`, `src/components/StoreBadges.astro`, `src/worker/redirect.ts`, `volcancito/app.json`, `volcancito/src/auth.ts`, `volcancito/docs/store-listing.md`
