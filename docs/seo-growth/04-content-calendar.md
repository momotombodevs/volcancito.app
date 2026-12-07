# Content calendar, December 2026 to February 2027 (Phase 7)

Thirteen weeks of guides for parents and teachers, six short videos and one YouTube song concept. Each guide answers one query parents type, links to the game page that matches it, offers the printable that matches it, and ends with the Google Play badge. Guide titles, scripts and on-screen text are in Spanish for Nicaraguan families; the planning notes are in English.

Labels: **[O]** observed, **[I]** inferred or estimated. Search demand comes from the keyword map in `01-baseline.md`, which is itself an estimate.

## Rules for every piece

- **Searchable first.** About 60% of the guides capture a query parents already type, about 30% are made to be shared (Nicaraguan words, the app checklist), and the rest is experiment (the song) [I, content-strategy split].
- **One sentence of information gain** per guide, written before drafting: what this page has that the current top results don't. If there is no such sentence, drop the guide.
- **Every guide ends the same way:** a link to its game page, the printable (once `/imprimibles/` is live), and the store badges rendered by `StoreBadges` with `campaign` set to the guide's campaign name (for example `guia-vocales`). The site already adds `utm_source=volcancito.app`, `utm_medium=website` and the campaign to the Play `referrer` [O, `src/lib/stores.ts`], so Play Console's third-party referrer report shows which guide brought installs.
- **Facts only from the product.** No MINED alignment, no FAS-method claim, no invented statistics about children; the vocabulary rule in `01-baseline.md` applies. Developmental claims ("a los 4 años un niño debe...") need a cited public source or stay out.
- **Paths.** Where guides live (`/guias/<slug>/` or elsewhere) is the main session's call; the slugs below are suggestions.
- **Long guides.** The three rows marked "long guide" are already published as site pages: `/guias/como-ensenar-las-vocales/`, `/guias/metodo-silabico/` and `/guias/numeros-sin-pantalla/`. Their Play campaign is `guia-<slug>`. This calendar schedules their distribution; the other rows are still to write.

## Calendar

Weeks start on Monday. "Video" refers to the scripts further down.

| Week of    | Guide (Spanish title)                                                         | Kind                         | Target query                                                           | Game page                        | Printable                                   | Play campaign                   | Video and social                      |
| ---------- | ----------------------------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------- | -------------------------------- | ------------------------------------------- | ------------------------------- | ------------------------------------- |
| 2026-12-07 | Cómo enseñar las vocales en casa                                              | Long guide, searchable       | cómo enseñar las vocales; juegos para aprender las vocales             | `/juegos/vocales/`               | Vocales                                     | `guia-como-ensenar-las-vocales` | Video 1                               |
| 2026-12-14 | Vacaciones de diciembre: 10 minutos al día para no olvidar las letras         | Short, searchable            | actividades para niños en vacaciones; repasar en vacaciones preescolar | `/juegos/`                       | Vocales; trazo de letras y números          | `guia-vacaciones`               | Video 4                               |
| 2026-12-21 | Palabras de Nicaragua para aprender a leer: guardabarranco, sacuanjoche y más | Short, shareable             | palabras de Nicaragua para niños; app educativa Nicaragua              | `/palabras-de-nicaragua/`        | Fichas de palabras de Nicaragua             | `guia-palabras-nicaragua`       | Video 5                               |
| 2026-12-28 | Juegos para aprender los números sin pantalla                                 | Long guide, searchable       | aprender a contar del 1 al 10; enseñar a contar a un niño              | `/juegos/numeros/`               | Hojas de trazo de letras y números          | `guia-numeros-sin-pantalla`     | WhatsApp card                         |
| 2027-01-04 | Método silábico paso a paso: ma, me, mi, mo, mu                               | Long guide, searchable       | método silábico; sílabas ma me mi mo mu                                | `/juegos/silabas/`               | Sílabas ma, me, mi, mo, mu                  | `guia-metodo-silabico`          | Video 2                               |
| 2027-01-11 | Hojas de trazo: cómo ayudar a tu hijo a trazar letras y números               | Short, searchable            | hojas de trazo letras y números; trazar letras                         | `/juegos/trazar/`                | Trazo de letras y números                   | `guia-trazo`                    | Video 4 (repost)                      |
| 2027-01-18 | Preparar a tu hijo para el preescolar: lo que puedes practicar en casa        | Short, searchable            | preparar a mi hijo para el preescolar; Educación Inicial               | `/por-edad/`                     | Vocales                                     | `guia-preescolar`               | WhatsApp card                         |
| 2027-01-25 | Antes de primer grado: vocales, sílabas y números para repasar en casa        | Short, searchable            | preparar a mi hijo para primer grado                                   | `/por-edad/`, `/juegos/silabas/` | Sílabas ma, me, mi, mo, mu                  | `guia-primer-grado`             | Video 6                               |
| 2027-02-01 | Lectoescritura en preescolar: ideas para maestras y maestros                  | Short, searchable (teachers) | lectoescritura preescolar; actividades de lectoescritura               | `/para-maestros/`                | Kit de aula (los 4 imprimibles y el afiche) | `guia-maestros`                 | School email (`05-awareness-plan.md`) |
| 2027-02-08 | Sumas y restas hasta 10 con frijoles, tapitas y los dedos                     | Short, searchable            | sumas para niños; restas para niños                                    | `/juegos/numeros/`               | None yet (candidate: hoja de sumas)         | `guia-sumas`                    | Video 3                               |
| 2027-02-15 | El abecedario en español: cómo enseñarlo letra por letra                      | Short, searchable            | aprender el abecedario; abecedario para niños                          | `/juegos/abecedario/`            | Trazo de letras y números                   | `guia-abecedario`               | Facebook post                         |
| 2027-02-22 | ¿A qué edad aprende a leer un niño?                                           | Short, searchable            | a qué edad aprende a leer un niño (AI question 13 in `01-baseline.md`) | `/por-edad/`                     | Vocales; sílabas                            | `guia-edad-leer`                | Facebook post                         |
| 2027-03-01 | Cómo elegir una app educativa para tu hijo: 7 preguntas antes de descargar    | Short, shareable             | app educativa sin anuncios; app infantil segura (AI question 15)       | `/`                              | None                                        | `guia-elegir-app`               | WhatsApp card                         |

Timing notes [I]:

- 7 and 8 December are La Gritería and La Purísima; week 1 is light by design (publish the guide, set up measurement).
- Late December and early January are school holidays; the holiday guide and the counting guide target parents at home.
- The Nicaraguan school year usually starts in late January or early February; confirm the 2027 date and move the preescolar, primer grado and teacher guides to the two or three weeks before it.

### Information gain per guide

What each guide adds that current top results (Spain and Mexico blogs, PDFs, YouTube songs, per `01-baseline.md`) don't have [I]:

1. **Vocales:** vowel words a Nicaraguan child already knows, a free printable without ads, and a 10-minute daily routine.
2. **Vacaciones:** a plan sized to Nicaragua's December break, not a generic summer list.
3. **Palabras de Nicaragua:** no children's resource online groups these words for early reading [O, baseline: "YouTube has nothing for kids"].
4. **Contar:** counting with objects found in a Nicaraguan home (frijoles, tapitas, mangos), and the 1 to 20 range the app uses.
5. **Método silábico:** the order of syllable families the app actually uses (m, p, s, l, t, n, d, r, c, g, j, v, b, f, ch, ll, ñ), with words for each.
6. **Trazo:** where to start each letter (the app's "empieza en el punto rojo y sigue la línea" [O, screenshot]), plus a free tracing sheet.
7. **Preescolar:** uses the terms Nicaraguan parents hear (Educación Inicial, I, II and III nivel) without claiming any official link.
8. **Primer grado:** a short home review list, written for parents, not teachers.
9. **Maestros:** a free classroom kit (printables plus a QR poster) with no sign-up and no student data.
10. **Sumas y restas:** sums and subtraction up to 10 with objects, matching the app's range.
11. **Abecedario:** the full alphabet with Spanish letters such as ñ, and how the app teaches ch and ll as syllables. If the guide states how many letters the Spanish alphabet has, cite the RAE.
12. **Edad para leer:** an answer that cites a public source for each age claim, then says what practice at home looks like.
13. **Elegir app:** a checklist parents can verify on any store page (ads label, in-app purchases label, data safety, offline, Spanish voice). Volcancito is one example, not the only answer.

### Distribution for each guide

Create once, then spread it for two weeks [I]:

1. Publish the page and submit the URL in Search Console (IndexNow runs on deploy [O, `package.json`]).
2. Facebook page post with one useful tip from the guide and the link.
3. A WhatsApp card (one image plus two lines) parents can forward; texts in `05-awareness-plan.md`.
4. The matching short video, posted the same week.
5. Pin the printable on Pinterest if you open an account; teachers in Latin America search printables there [I].
6. Week 13: look at which guides got clicks in Search Console and write the next quarter from those queries.

## Short videos (Reels, TikTok, Shorts)

Six scripts, 9:16, 20 to 30 seconds, one file posted to Facebook Reels, Instagram Reels, TikTok and YouTube Shorts.

Rules for all six:

- **No identifiable children.** Only the phone screen and adult hands. No child's face, voice, name, school uniform or anything that shows where the family lives. If a child's hand ever appears, get written consent from the parent first, and still prefer an adult hand.
- **Screen recordings of the real app** on Android with a clean status bar, using a test profile with a fictional name. Show only features that exist; the shot lists below describe the games as the store listing and screenshots show them, so adjust a shot if a game plays differently.
- **Captions burned in**, 2 lines at most, 3 to 5 words per line; most people watch without sound.
- **Sound:** the app's own audio and the parent voice-over. No copyrighted music.
- **Ending:** the logo and `Gratis en Google Play`, with the voice-over saying it. After the iOS launch, change the end card to `Gratis en Google Play y App Store`.
- **Link** in the post text or first comment: `volcancito.app` (the site's badges carry attribution) or the Play link with `utm_source` set to the platform (see `05-awareness-plan.md`).
- **YouTube Shorts setting:** these speak to parents. Whether to mark them "made for kids" is your call; YouTube judges the content, and a children's game on screen may be classed as made for kids [I].

### Video 1: Vocales

| Time    | Shot                                                                          | Voice-over (parent)                                                      | On-screen text                  |
| ------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------- |
| 0-3 s   | Home screen, finger taps the "aeiou" card                                     | ¿Tu hijo ya conoce las vocales?                                          | `Las vocales en 10 minutos`     |
| 3-15 s  | The Vocales game: the voice reads the instruction, a tap on the right picture | Una voz le lee cada instrucción, así que no necesita saber leer todavía. | `Una voz en español le explica` |
| 15-24 s | Two or three more rounds; stars appear                                        | Abeja, elefante, iguana, oso, uva. Palabras con dibujos que reconoce.    | `abeja · elefante · iguana`     |
| 24-30 s | End card                                                                      | Volcancito. Gratis en Google Play.                                       | `Gratis en Google Play`         |

Post text: `Así practica las vocales con palabras y dibujos. Gratis y sin anuncios.`

### Video 2: Sílabas

| Time    | Shot                                                 | Voice-over                                                   | On-screen text               |
| ------- | ---------------------------------------------------- | ------------------------------------------------------------ | ---------------------------- |
| 0-3 s   | Syllables screen: cow picture, "va" and an empty box | Va... ¿qué falta para decir vaca?                            | `va + ? = vaca`              |
| 3-12 s  | Finger taps "ca"; the word completes                 | Así se aprenden las sílabas: juntando pedacitos de palabras. | `Forma palabras con sílabas` |
| 12-24 s | Two more words from other syllable families          | Ma, me, mi, mo, mu, y después la p, la s, la l y muchas más. | `ma me mi mo mu`             |
| 24-30 s | End card                                             | Volcancito. Gratis en Google Play.                           | `Gratis en Google Play`      |

Post text: `Ma, me, mi, mo, mu: así empieza a leer palabras completas.`

### Video 3: Restas con uvas

| Time    | Shot                                                           | Voice-over                                             | On-screen text            |
| ------- | -------------------------------------------------------------- | ------------------------------------------------------ | ------------------------- |
| 0-3 s   | Subtraction screen: seven bunches of grapes, three crossed out | Siete racimos de uvas. Quitamos tres. ¿Cuántos quedan? | `7 - 3 = ?`               |
| 3-12 s  | Finger taps 4; the screen celebrates                           | Con dibujos para contar, la resta se entiende.         | `Restas con dibujos`      |
| 12-24 s | A sum round                                                    | Sumas y restas hasta 10, un poquito cada día.          | `Sumas y restas hasta 10` |
| 24-30 s | End card                                                       | Volcancito. Gratis en Google Play.                     | `Gratis en Google Play`   |

Post text: `Sumas y restas hasta 10, con dibujos para contar.`

### Video 4: Trazar la letra a

| Time    | Shot                                                | Voice-over                                                           | On-screen text                |
| ------- | --------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------- |
| 0-3 s   | Tracing screen with the letter a and the red dot    | ¿Por dónde se empieza la letra a?                                    | `¿Por dónde empieza la a?`    |
| 3-15 s  | Adult finger traces from the red dot along the line | Empieza en el punto rojo y sigue la línea. Igual que en el cuaderno. | `Empieza en el punto rojo`    |
| 15-24 s | A number traced (for example 5)                     | Todo el abecedario y los números del 1 al 9, con el dedo.            | `Letras y números del 1 al 9` |
| 24-30 s | End card                                            | Volcancito. Gratis en Google Play.                                   | `Gratis en Google Play`       |

Post text: `Practica el trazo de letras y números con el dedo. Gratis y sin anuncios.`

### Video 5: Palabras de Nicaragua

| Time    | Shot                                                  | Voice-over                                           | On-screen text                          |
| ------- | ----------------------------------------------------- | ---------------------------------------------------- | --------------------------------------- |
| 0-3 s   | Mi Nicaragua: the guardabarranco card                 | Guardabarranco, sacuanjoche, gallo pinto.            | `Palabras de aquí para aprender a leer` |
| 3-15 s  | Tap through cards: sacuanjoche, mono congo, Momotombo | Tu hijo aprende a leer con palabras que oye en casa. | `sacuanjoche · mono congo · Momotombo`  |
| 15-24 s | The sentence game ordering «el guardabarranco canta»  | Y después las lee en oraciones cortas.               | `«el guardabarranco canta»`             |
| 24-30 s | End card                                              | Volcancito. Gratis en Google Play.                   | `Gratis en Google Play`                 |

Post text: `Guardabarranco, sacuanjoche, gallo pinto: palabras de Nicaragua para aprender a leer.`

### Video 6: Zona de padres

| Time    | Shot                                                        | Voice-over                                                          | On-screen text              |
| ------- | ----------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------- |
| 0-3 s   | The multiplication question at the gate, an adult answers   | Esta parte es solo para mí.                                         | `Solo para adultos`         |
| 3-12 s  | Settings: daily limit set to 15 minutes                     | Yo decido cuánto juega: 15, 30 o 45 minutos, y la hora de descanso. | `Tú decides el tiempo`      |
| 12-24 s | Progress: "Le cuesta un poco" list with the practice button | Y veo qué le cuesta un poco, para practicarlo.                      | `Ves qué le cuesta un poco` |
| 24-30 s | End card                                                    | Volcancito. Sin anuncios y gratis en Google Play.                   | `Gratis en Google Play`     |

Post text: `Sin anuncios, sin compras y con límite de tiempo que eliges tú.`

## YouTube concept: canción de las vocales

**Why.** "Canción de las vocales" is a large query on YouTube, led by Toy Cantando and Pinkfong [O, baseline], and Volcancito's brand search on YouTube returns fireworks [O, baseline]. A song with the app's own art gives the brand one real video and a reason for parents to search "Volcancito".

**Honesty note.** The vowel words in the app (abeja, araña, avión...) are general Spanish, not Nicaraguan words [O, `volcancito/src/content/data/vowels.json`]. The Nicaraguan part is the bridge, which uses Mi Nicaragua cards. Title it so it does not promise more:

- Title: `Canción de las vocales con dibujos | a e i o u | Volcancito`
- Description first line: `Canta las vocales con palabras y dibujos, y encuentra las vocales en palabras de Nicaragua como guardabarranco y Ometepe.`

### Lyrics draft (Spanish)

Original melody, written or commissioned by you. Do not reuse the melody of an existing song.

```text
Coro
A, e, i, o, u,
las canto yo, las cantas tú.
A, e, i, o, u,
¡cinco vocales y tú!

A
Con la a, la abeja,
con la a, la araña,
con la a vuela el avión.
A, a, a, ¡qué linda canción!

E
Con la e, el elefante,
con la e, la estrella,
con la e, barre la escoba.
E, e, e, ¡canta otra vez!

Coro

I
Con la i, la iguana,
con la i, la isla,
con la i, la iglesia.
I, i, i, ¡cantamos así!

O
Con la o, el oso,
con la o, el ojo,
con la o, la oveja.
O, o, o, ¡qué bien sonó!

U
Con la u, la uva,
con la u, el uno,
con la u, la uña.
U, u, u, ¡ahora cántala tú!

Puente: Nicaragua
La o de Ometepe,
la a de guardabarranco,
la e de sacuanjoche,
¡vocales de mi Nicaragua!

Coro
```

Check before recording: every word above is in `vowels.json` [O] or is a Mi Nicaragua card [O, brief], and each bridge line points at a vowel that really is in the word (Ometepe starts with o; guardabarranco has a; sacuanjoche ends in e).

### Storyboard outline (16:9, about 2 minutes)

| #   | Section         | Picture                                                                                            | Text on screen                           |
| --- | --------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 1   | Intro (5 s)     | The Volcancito mascot (the smiling volcano) on the cream background                                | `Canción de las vocales`                 |
| 2   | Chorus          | The five vowels bounce in one by one, in the app's vowel colours                                   | `a e i o u`                              |
| 3   | Verse per vowel | The big vowel on the left; each word's app illustration appears on the right as it is sung         | The vowel and the word, large, lowercase |
| 4   | Chorus          | Vowels again; the mascot "sings"                                                                   | `a e i o u`                              |
| 5   | Bridge          | Mi Nicaragua cards: Ometepe, guardabarranco, sacuanjoche; the sung vowel lights up inside the word | `Ometepe` with the o highlighted, etc.   |
| 6   | Final chorus    | All the words from the verses in a grid                                                            | `a e i o u`                              |
| 7   | End (10 s)      | Logo and a still of the vowel game                                                                 | `Volcancito: aprende a leer jugando`     |

Production notes [I]:

- Built from the app's own illustrations (`volcancito/src/content/data/art.json` and the art assets), animated with a programmatic tool such as Remotion or Hyperframes, so letters render cleanly. Do not use AI video generation for letters or words; it renders text badly.
- Lowercase letters, matching how the app teaches them.
- Set the video as made for kids in YouTube Studio: it is a children's song. That turns off comments and personalized ads; keep monetization off so no ads play before a children's video on the brand's channel.
- Made-for-kids videos lose some features such as end screens and cards [I]; put `volcancito.app` in the description and in the last frame instead.
- Shorts cut: the chorus plus one verse, 9:16, posted the same week as the full video.
- Schedule: script and melody in January, animation in February, publish in the week of 2027-03-01 or the first week of school, whichever comes first.
