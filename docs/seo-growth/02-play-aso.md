# Google Play ASO (Phase 6)

New copy and a change plan for the live Play listing "Volcancito: leer y contar" (`dev.momotombo.app.volcancito`). Everything here is applied by you in Play Console; nothing in this file has been published. Store copy is in Spanish for Nicaraguan families; the analysis is in English.

Labels follow `01-baseline.md`: **[O]** observed, **[I]** inferred or estimated. Character counts were computed with Python `len()` on the exact text in each code block (Unicode characters, so `í` counts as one).

## Audit against the baseline

The app is a challenger: no ratings, no install count shown, brand searches confused with fireworks on YouTube [O, baseline]. Every character counts, so the listing is judged against textbook ASO.

| Area              | Today                                                                                                                     | Gap                                                                                                                                       | Fix in this file                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Title             | "Volcancito: leer y contar" (25/30) [O]                                                                                   | Shares the phrase "leer y contar" with the app "Leer y Contar" (`com.bergman.lerecontar`) [O]; misses the head term "aprender a leer" [I] | Three options below                                    |
| Short description | "Aprende a leer y contar jugando: letras, sílabas, números, sumas y trazos." (in `store-listing.md`) [O]                  | Says "letras" where parents search "vocales" and "abecedario" [I]; no "sin anuncios"                                                      | Three options below                                    |
| Full description  | Live text is older than `volcancito/docs/store-listing.md`, with fewer syllables and less Nicaragua content [O, baseline] | Lacks "gratis", "sin internet", "preescolar", "ma me mi mo mu" and the Nicaraguan words [O, baseline]                                     | Complete new text below                                |
| Screenshots       | 6 phone captures, raw UI, no caption text (`docs/store-assets/android-phone/01…06`) [O]                                   | A parent scrolling fast can't tell what each screen teaches [I]; Play allows up to 8                                                      | Caption plan and 2 extra screens                       |
| Feature graphic   | Logo plus "Aprende a leer y contar jugando" (`feature-graphic.jpg`) [O]                                                   | Says nothing about what makes Volcancito different [I]                                                                                    | Text idea below                                        |
| Promo video       | None seen in the assets folder [I]                                                                                        | Nothing moves on the listing                                                                                                              | 30-second idea below                                   |
| Ratings           | None yet [O, baseline]                                                                                                    | The strongest conversion signal is missing                                                                                                | Review-request plan (needs your approval and app code) |
| Teacher Approved  | No badge [O, baseline]                                                                                                    | Depends on Google's review, not on us                                                                                                     | Notes below                                            |

## Title (30 characters)

| Option | Title                           | Chars | Trade-offs                                                                                                                                                                                                                                         |
| ------ | ------------------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A      | `Volcancito: leer y contar`     | 25    | Keep. Matches the App Store name in `store-listing.md`. But "leer y contar" is also the full name of Bergman's app, which appears in three generic searches where Volcancito does not [O]; a parent typing "leer y contar" may land on either [I]. |
| B      | `Volcancito: aprender a leer`   | 27    | Puts the highest-demand intent ("aprender a leer", keyword map row 1) in the strongest field and ends the name overlap. Loses "contar" from the title, so the short description must carry "contar", "números" and "sumas". **Recommended** [I].   |
| C      | `Volcancito: vocales y sílabas` | 29    | Targets two terms where Volcancito is outside the top 30 [O]. Drops both reading-in-general and numbers; narrower than the product [I].                                                                                                            |

Play's metadata policy bans prices or promotions ("gratis"), rankings ("#1", "mejor"), emojis and ALL CAPS in the title [O, Play metadata policy], so none of the options use them.

**Sequencing.** Change the descriptions first, then wait about 4 weeks before changing the title, so the search-term report in Play Console can show which change moved what [I]. Changing both at once makes the effect impossible to separate. If you pick B, decide whether the App Store name should match (`03-ios-launch.md` assumes it can differ).

## Short description (80 characters)

| Option | Text                                                                           | Chars | Pairs with | Notes                                                                                                                                           |
| ------ | ------------------------------------------------------------------------------ | ----- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1      | `Aprende a leer y contar jugando: vocales, sílabas, números, sumas y trazos.`  | 75    | Title B    | Closest to today's text; swaps "letras" for "vocales". Carries "contar", "números" and "sumas" that title B drops. **Recommended with B.**      |
| 2      | `Vocales, abecedario, sílabas ma me mi mo mu y números para preescolar.`       | 70    | Title A    | Keyword-dense without stuffing; "preescolar" is the term parents and MINED use [O, baseline]. **Recommended if you keep A.**                    |
| 3      | `Aprender a leer y contar con palabras de Nicaragua. Sin anuncios ni compras.` | 76    | A or B     | Leads with the positioning. Converts on trust rather than on keywords [I]. Good candidate for a store listing experiment against option 1 or 2. |

A fourth variant puts "gratis" up front: `Juegos gratis para aprender a leer y contar: vocales, sílabas y números.` (72). The metadata policy text bans price wording in the title, icon and developer name only [O]; I could not confirm whether Google also discourages it in the short description, so treat this one as a risk and test it last [I].

## Full description (4000 characters)

2,547 characters including spaces and line breaks, leaving room for later additions. It uses each target phrase once or twice in a sentence a parent would read: aprender a leer, vocales, abecedario, sílabas ma me mi mo mu, números, sumas, trazar letras, preescolar, gratis, sin anuncios, sin internet, palabras de Nicaragua. Facts come only from `store-listing.md`, the screenshots and the product brief.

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
Los juegos que ya están en el teléfono se juegan sin internet. Para crear la cuenta sí necesitas conexión.

ZONA DE PADRES
Está protegida con una pregunta de multiplicar para adultos. Ahí eliges el límite diario (15, 30 o 45 minutos, o sin límite), la hora de descanso, la voz, los sonidos y cuántas preguntas tiene cada ronda. También ves cuánto juega cada niño y qué le cuesta un poco, para practicarlo.

PRIVACIDAD
• Gratis, sin anuncios y sin compras dentro de la app.
• Sin rastreo ni publicidad.
• La cuenta es del adulto y se crea con Apple o Google. Los niños no necesitan correo ni contraseña.
• Cada niño tiene su propio perfil. El progreso se guarda en la cuenta familiar, así que no se pierde al cambiar de teléfono.
• Puedes borrar la cuenta y todos sus datos desde la Zona de padres.

Hecho por Momotombo Devs. Más información en volcancito.app.
```

Before pasting, check three facts against the current build, because the store listing must match the app:

1. The syllable families named in the "Sílabas" line (pa, sa) are in the game today (the brief lists m, p, s, l, t, n, d, r, c, g, j, v, b, f, ch, ll, ñ).
2. "Los juegos que ya están en el teléfono se juegan sin internet" matches what a fresh install does offline (the app has an offline screen, `volcancito/src/app/offline.tsx` [O]).
3. All 20 Mi Nicaragua cards are in the release that is live (the home screenshot shows "Nicaragua 2 de 12", which may be unlock progress or a smaller set [O]).

Do not add "hecho en Nicaragua", a MINED reference or a FAS-method claim unless you confirm it is true; the baseline's vocabulary rule applies here too.

Once `/imprimibles/` is live, the last line can become `Más información y hojas para imprimir en volcancito.app.` (+22 characters, total 2,569).

## Screenshots (up to 8 on phones)

Order stays as today: home, syllables, subtraction, tracing, path, parents area. Each caption is a short headline plus one smaller line, placed above the phone frame on the app's cream background. Play does not read text inside images for search as far as is documented [I], so captions are for conversion: a parent should understand the screen in one second.

| #   | Screen (file)                 | Headline (chars)                          | Smaller line                               | What it proves                            |
| --- | ----------------------------- | ----------------------------------------- | ------------------------------------------ | ----------------------------------------- |
| 1   | Home (`01-inicio.png`)        | `Aprende a leer y contar jugando` (31)    | `Gratis y sin anuncios`                    | What the app is, and the price            |
| 2   | Syllables (`02-silabas.png`)  | `Forma palabras con sílabas` (26)         | `ma me mi mo mu, pa pe pi po pu y más`     | The reading method parents look for       |
| 3   | Subtraction (`03-restas.png`) | `Sumas y restas hasta 10` (23)            | `Con dibujos para contar`                  | Numbers, not only letters                 |
| 4   | Tracing (`04-trazar.png`)     | `Traza letras y números con el dedo` (34) | `Todo el abecedario y del 1 al 9`          | Writing practice                          |
| 5   | Path (`05-camino.png`)        | `Un nivel corto cada día` (23)            | `Con estrellas y stickers`                 | A small daily habit, not hours            |
| 6   | Parents (`06-zona-de-padres`) | `Tú decides cuánto tiempo juega` (30)     | `Zona de padres con límite diario`         | Control for the adult                     |
| 7   | New: a Mi Nicaragua card      | `Palabras de Nicaragua` (21)              | `guardabarranco, sacuanjoche, gallo pinto` | The thing no competitor has [I, baseline] |
| 8   | New: Oraciones                | `Lee oraciones cortas` (20)               | `«el guardabarranco canta»`                | Progress past syllables                   |

Notes:

- **Recapture screen 1** with a fictional child name. Today it shows the profile name "Manuel" [O]; a store image should never carry a real child's name.
- **Screens 7 and 8 need new captures** from a signed-in test account on the same Samsung Galaxy A15 setup, at 1080×2160 [O, `store-listing.md`].
- **Test the first slot later.** Syllables (screen 2) may convert better as the first image than the home screen, because it shows learning, not a menu [I]. Run it as a store listing experiment once traffic allows (see "Experiments" below).

## Feature graphic (1024×500)

Keep the current layout (icon left, wordmark right) and replace the tagline with two lines:

```text
Aprende a leer y contar jugando
Vocales, sílabas y números con palabras de Nicaragua
```

Keep text away from the centre of the image: when a promo video is attached, Play draws a play button over the feature graphic [I]. No "gratis" or ranking words in the graphic, to stay clear of the same metadata rules as the title [I].

## Promo video (optional, after screenshots)

A 30-second YouTube video, screen recording only, made for parents:

1. 0-3 s: the syllables screen completing "va-ca". Text on screen: `Así aprende a leer tu hijo`.
2. 3-10 s: vowels and alphabet, a voice reading the instruction aloud.
3. 10-18 s: subtraction with grapes, then tracing the letter a.
4. 18-24 s: a Mi Nicaragua card (guardabarranco).
5. 24-28 s: Zona de padres, daily limit set to 15 minutes.
6. 28-30 s: logo and `Gratis en Google Play. Sin anuncios.`

Parent voice-over in Spanish, captions burned in, no child's face, voice or name. Requirements to check in Play Console help before uploading [I]: a single public or unlisted YouTube video (not a playlist), not age-restricted, with monetization turned off. The YouTube "made for kids" setting is your decision: the video addresses parents, but YouTube judges the content itself, and a screen recording of a children's game may be classed as made for kids [I]. Both settings are acceptable for a listing video; pick one and keep it consistent across the channel.

## Category and tags

- **Category: Educación.** Keep it [O]. It is where parents browse, and the Families program classifies children's apps by target age, not by a separate category.
- **Tags: up to 5, chosen from Play Console's fixed list** (Store presence → Store settings). Pick the ones closest to preschool, reading and math. The exact tag names were not checked [I]; choose only tags that describe the app, since wrong tags can hurt relevance.

## Families program and Teacher Approved

**Families policy** applies because the target audience includes children [O, Play Console requires the declaration]. What it requires, as far as the live listing already shows compliance [I]:

- Target audience and content declaration matching reality (ages 3 to 8 means Play's "5 and under" and "6 to 8" groups).
- An accurate Data safety form; a privacy policy URL (`https://volcancito.app/privacidad`).
- No ads, or only Families-certified ad SDKs (Volcancito has no ads [O]).
- No collection or sharing of identifiers from children beyond what the policy allows; account and data deletion available (in-app deletion exists [O]).

Re-read the Families policy in Play Console before every release that adds an SDK; the policy, not this file, is the source of truth.

**Teacher Approved** [O, Play Console Help, answer 10075896]:

- There is no application. Apps that comply with the Families policy and meet the review requirements enter the review queue automatically. Approval gives a badge and possible placement in the Kids tab.
- Spanish is a supported language. The help page does not list supported countries, so whether a Nicaragua-focused app is reviewed is unknown.
- Excluded types include apps designed to be used with an adult and apps designed primarily for classroom use. Volcancito is built for a child playing alone at home, so it should not hit these exclusions [I].
- The Play Console status "Can't be reviewed" covers apps with too few downloads. Expect this status early on.
- Nothing is guaranteed. Do not mention Teacher Approved anywhere (site, social, press) unless the badge appears.

Where to look: Play Console → Policy and programs → App content and the Teacher Approved status card (the exact menu name may differ).

## es-419 default listing vs a Nicaragua custom store listing

What Play Console allows [O, Play Console Help, answer 9867158]:

- Up to 50 custom store listings. Each can target countries or regions, a unique URL (`&listing=<param>`), or segments such as search keywords, churned users or ads traffic.
- A country can be targeted by only one listing at a time. The default listing is shown in every country you don't target.
- Custom listings are not auto-translated; the default listing is.

What is uncertain [I]: whether a single-country listing for Nicaragua is accepted (the help page implies yes but does not say it), and whether Play uses custom-listing text for search ranking. Most ASO guidance assumes ranking uses the default listing and its translations [I]; plan on that.

**Recommendation.** Keep one default listing in Spanish (Latin America, `es-419`) with the Nicaragua-specific copy above. The whole product is Nicaraguan, so a separate Nicaragua listing would repeat the same text. A custom listing is worth it later for two cases:

1. **Diaspora.** A listing for the United States, Costa Rica or Spain that talks to families keeping Nicaraguan words alive abroad, if the app is distributed in those countries (check Countries/regions in Play Console first).
2. **Campaign URLs.** A `&listing=maestros` page with teacher-focused screenshots for the classroom kit (see `05-awareness-plan.md`).

The search-keyword segment ("show this listing to people who searched X") also exists [O]; its availability for a small app was not checked [I].

## Experiments

Store listing experiments test graphics and descriptions on a share of real traffic. At current volume (no install count shown yet [O]), an experiment may never reach a confident result [I]. Start one only when the listing gets steady daily visitors from Nicaragua, test one change at a time, run it at least 7 days, and in this order: short description (option 1 or 2 vs 3), first screenshot, feature graphic. Whether the title can be tested was not confirmed [I].

## Review-request plan (needs your approval; app code, not written here)

Goal: the first ratings, asked only of adults, at a moment when they have seen value.

**Where.** Inside the Zona de padres only, which is already behind the adult multiplication question [O]. Never on a child screen, never after a game, never as a reward.

**API.** Google Play In-App Review API (`ReviewManager`), launched from the Zona de padres. In Expo this is usually the `expo-store-review` package (`StoreReview.requestReview()`), which calls the Play API on Android and Apple's prompt on iOS [I]; adding it needs your approval like any dependency.

**Rules from Google** [O, developer.android.com in-app review guide]:

- Ask only after the user has experienced enough of the app to give useful feedback.
- Don't ask any question before or while showing the card ("¿Te gusta la app?" is not allowed), and don't predict the rating.
- Show the card as-is, with nothing over it, and don't remove it in code.
- Google applies a quota that can silently skip the card; don't put a "Calificar" button that calls the API. For a visible button, link to the Play listing instead.

**Timing proposal** [I]:

1. The adult opens the Zona de padres.
2. The family has used the app on at least 3 different days, and one child profile has finished at least 5 levels (local counters already implied by the progress screen; no new data leaves the phone).
3. At most once per app version, and at most twice in 12 months per device, whichever comes first, even if Google's quota would allow more.
4. Never within a session where the daily limit was reached ("time up" screens are a bad moment).

**Also add**, behind the same gate: a static "Calificar en Google Play" row in the Zona de padres → Ayuda screen that opens the listing URL. No incentives of any kind (no stars, stickers or unlocks for rating).

**Replies.** Answer every review in Play Console within a few days, in Spanish, signed "Equipo Volcancito". Never mention the child.

## Android App Links (`assetlinks.json`)

App Links let `https://volcancito.app/...` open the app directly. They require `/.well-known/assetlinks.json` on the site (package name plus the SHA-256 fingerprint of the Play app signing key) and an `intentFilters` entry with `autoVerify` in `app.json`.

Today the app uses the custom scheme `volcancito://` and has no `intentFilters` [O, `volcancito/app.json`]. **Only worth doing if the app gets routes that are worth linking**, for example `volcancito.app/juegos/vocales/` opening the vowel game, or a link from an email that opens the Zona de padres. The planned web pages are for parents who don't have the app yet; sending them into the app would skip the page that convinces them. Recommendation: skip for now; revisit together with iOS universal links (`03-ios-launch.md`).

## Your checklist in Play Console

Do these in order. Each one is a manual step for you.

1. [ ] Re-check the three facts under "Full description" against the live build.
2. [ ] Store presence → Main store listing (Spanish, Latin America): paste the new full description.
3. [ ] Paste the short description (option 1 if you plan title B, option 2 if you keep A).
4. [ ] Recapture screen 1 without a real name; capture screens 7 and 8; add captions; upload all 8.
5. [ ] Replace the feature graphic tagline.
6. [ ] Store settings: confirm category Educación; choose up to 5 tags.
7. [ ] Note the date of steps 2 to 5. After about 4 weeks, read Statistics/acquisition by search term and decide on the title (A, B or C).
8. [ ] Policy → App content: re-read the target audience and Data safety answers; confirm they still match the app.
9. [ ] Check the Teacher Approved status card; note it in the monthly report.
10. [ ] Countries/regions: write down where the app is distributed (needed for the diaspora plan).
11. [ ] Decide on the review-request plan; if yes, ask for the app change in the `volcancito` repo.
12. [ ] Optional later: promo video, store listing experiment, `&listing=maestros` custom listing.
13. [ ] Copy the final text back into `volcancito/docs/store-listing.md` so the repo matches the store.

## Sources

- Play metadata policy: https://support.google.com/googleplay/android-developer/answer/9898842
- Custom store listings: https://support.google.com/googleplay/android-developer/answer/9867158
- Teacher Approved: https://support.google.com/googleplay/android-developer/answer/10075896
- In-App Review API: https://developer.android.com/guide/playcore/in-app-review
- Listing and asset facts: `volcancito/docs/store-listing.md`, `volcancito/docs/store-assets/`, `volcancito/app.json`
