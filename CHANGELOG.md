# NeoBetterValues change log

NeoBetterValues is a derivative of [NeoValues](https://github.com/neomediavalist/neovalues) (CC BY-NC-SA 4.0). This log covers everything changed from the NeoBetterValues build that was first uploaded (the "color-icons" zip) up to the current v1.3. Dates are approximate: they follow the days the project notes were saved, so each section covers a working session.

## At a glance (uploaded build -> now)

| | Uploaded build | Now |
|---|---|---|
| Dimensions | 12 | 12 |
| Values (all categories) | 186 | 288 |
| Ideologies | 240 | 364 |
| Philosophical values | 11 | 52 |
| Ethical values | 16 | 27 |
| Praxis values | 6 | 24 |
| Values in the original nine categories | 157 | 185 |
| Test modes | 1 (simple) | 2 (simple + complex) |
| Files (mostly icons) | 222 | 330 |

## What is different from NeoValues

Already true in the uploaded build: three extra dimensions on top of NeoValues' nine (Philosophical, Ethical, Praxis), colored badge icons, and five interface languages.

Added since then:

- **Complex test (new):** a second quiz that lets you give several answers per category (like HyperValues), with its own results page. The original simple test is untouched.
- **Results tools:** export your result as a PNG, copy a share link, and open shared results.
- **Exploration tools:** click any value to see every ideology that holds it, related ideologies on each ideology page, and search on the Values and Ideologies pages.
- **Reworked main menu** with live counts, a v1.3 badge, and a Discord button.
- **Many more values and ideologies**, with icons that cite their source (a reference for the idea behind each glyph, or a named credit).
- **Marxist-group rework** so the group only contains Marxist currents.
- **Corrected data:** several broken or unreachable entries were fixed (listed below).

## v1.3 (December 12, 2026 and the following sessions)

**Complex test (multi-answer mode)**
- New pages `complex.html`, `complex-results.html`, and scripts `complex.js`, `complex-match.js`. Linked from a "Complex test" card on the main menu.
- Walks the same question tree as the simple test; after each answer you can add another position in the same category (already-picked positions are hidden), skip a category, or go back.
- Scoring reuses the simple test's subcategory similarity and incompatibility rules and adds a coverage term; picking an ideology's full profile ranks it first for all but five (deliberately down-weighted) ideologies.
- Results show the best match, the closest alternative, the top 12 with percentages, and every position you picked; PNG export and share links work here too.

**Icons**
- 105 of the icons I had generated were redrawn with detailed, historically grounded imagery from Game-icons.net (CC BY 3.0, credited in `ICON_CREDITS.md`) instead of one repeating glyph: for example Hegelianism (owl of Minerva), Entryism (Trojan horse), Cynicism (Diogenes' lantern), Puritanism (pilgrim hat), Boycott (Montgomery bus), Nietzscheanism (eagle). Badge styles were kept.
- The Traditional Progressivism icon is credited to @k.6746 (Discord) on its description page.
- The Technological Meliorism icon is the Crystal Palace (Great Exhibition, 1851).

**Values**
- New technology value, Technological Meliorism: steady, practical technological progress in methods, safety, living conditions, and lifestyle.

**Ideologies**
- Removed Post-left.
- Added: Anarcho-Nihilism, Deleuzianism, Foucauldianism, Ontological Anarchism, Structural Marxism, Post-Operaismo, Agonistic Democracy, Posthuman Anarchism, Post-Foundationalism, Post-Structuralism, Libidinal Economy, Marxism, Leninism, Marxist Humanism, Critical Theory, Analytical Marxism, Gaddafism, and Fockewulfism (twelve values taken from a submitted custom result). Situationism and Autonomism were already present.
- Marxist group rework: Dengism and Cyber-Communism moved to Socialist, Juche moved to Third Position, Council Communism moved into Marxist, and Third Worldism was rewritten as a Marxist current (Maoism-Third Worldism and dependency theory) with a new Gaddafism entry for the nationalist "Third International Theory" it had been drifting toward.

**Earlier in v1.3 (version bump)**
- Discord button on the main menu (https://discord.gg/BMCMkN4qNA); version badge reads v1.3.
- New ideology Existentialist Accelerationism.
- Clicking a value opens its description page, which now lists the ideologies that hold it; ideology pages list related ideologies.
- "Save as image" (PNG), "Copy share link", and search boxes on the Values and Ideologies pages.

## v1.1 (December 9-12, 2026)
- Reworked main menu: hero, live counts, Start button, and cards for Custom results, Values, and Ideologies, using the existing theme, fonts, and corner theme toggle.
- 29 values added to the original nine categories (Islamic Economics, Gift Economy, Energy Accounting, Stakeholder Capitalism; Wealth Tax, Basic Income Dividend, Sovereign Wealth Fund; Libertinism, Puritanism, Folk Traditionalism; Epistocracy, Kritarchy, Elective Monarchy, Participatory Democracy; Constitutional Patriotism, Localism, Assimilationism; Non-Alignment, Collective Security, Autarky; Appropriate Technology, Open-Source Commons, Degrowth; Rehabilitationism, Harm Reduction, Zero Tolerance; City-State, Bioregionalism, Supranational Union), each reachable through a "more specific" quiz option.
- 35 ideologies added, including Islamic Socialism, Degrowth, Seasteading, Charter Cities, Epistocracy, Swadeshi, Localism, and World Federalism.
- Slavery System (economics) added with a shackles icon; Futurism (culture) added with the supplied dagger-and-oak icon and description.
- Counter-economics was removed from Economics and now exists only as a Praxis value.
- Fascist-era profile corrections: Italian Fascism gained Alternative Modernism and Regimentalism; National-Socialism gained Alternative Modernism; Sansepolcrismo was reworked (Alternative Modernism + Futurism, Romantic Nationalism, Social Corporatism); Juche and Stalinism have no cultural value, and Juche gained Totalism. Descriptions now name the terms used in each doctrine and anthem.
- Alternative Modernism keeps its original ouroboros icon; the Supranational Union icon is now the European circle of stars.
- Hierarchical Communism returned to the original artwork; Collective Distribution uses the supplied hammer and sickle fitted inside a circle.

## v1.0 build work (December 3-6, 2026)
- **Main screen:** removed the Change log, License, Contact, Other tests, Discord, GitHub, and Support (donate to Ukraine) buttons.
- **Ideologies:** Landianism replaced by Xenocapitalism (early Nick Land) and Dark Enlightenment (later Nick Land); added Defensive Accelerationism, Techno-Optimism, Xenofeminism, Fully Automated Luxury Communism, Network State, Singularitarianism, Marxist Accelerationism, Stoic Accelerationism, and Paradise Engineering; later 61 more (including Siegeism with no philosophical, ethical, or praxis values, and many movement and thinker entries).
- **Philosophical values (11 to 52):** Kantianism, Nietzscheanism, German Idealism, Actual Idealism, Spinozism, Machiavellianism, Hegelianism, Rousseauianism, Platonism / Neo-Platonism, Aristotelianism, Fichteanism, Cynicism, Relativism, Solipsism, Fatalism, Determinism, Skepticism, Confucianism, Daoism, Legalism, Thomism, Hobbesianism, Lockeanism, Positivism, Phenomenology, Dialectical Materialism, Transcendentalism, Objectivism, Stirnerism, Pantheism, Buddhism, Mohism, Ubuntu, Pessimism, Perennialism, Personalism, Gnosticism, Naturalism, Cartesianism, Humeanism, Burkeanism; each has an icon, translated name, description, quiz path, and matching ideologies. Existentialism and Absurdism, previously held by no ideology, were assigned.
- **Ethical values (16 to 27):** Contractualism, Care Ethics, Divine Command Ethics, Natural Law, Eudaimonism, Natural Rights, Ecocentrism, Authenticity Ethics, Nonviolence, Moral Sentimentalism, Honor Ethics; the twelve placeholder ethical icons were redrawn.
- **Praxis values (6 to 24):** Civil Disobedience, Guerrilla Struggle, Community Organizing, Entryism, Metapolitics, Prefigurative Politics, Mutual Aid, Trade Unionism, Secession and Exit, Coup d'Etat, Populist Mobilization, Acceleration Strategy, Strategic Withdrawal, Restorationism, Mass Party Building, Popular Education, Agitation and Propaganda, Boycott and Divestment; 298 ideologies were reassigned a more accurate praxis because six values were too few.
- **Icons:** all "AI generated" labels removed and replaced with links to the idea behind each glyph; twenty older icons that carried the label were remade; every generated icon was restyled toward the look of the original artwork.
- **Quiz:** a Traditional Progressivism option was added to the culture question so every value is reachable; new branches for the philosophical, ethical, and praxis values.

## Fixes
- Russian Imperial Cult had a mistyped taxation value (letter case) that made it unreachable.
- Libertarianism listed an ethical value under philosophical values.
- Fair Tax and Traditional Progressivism, which no ideology previously held, were assigned.
- A stale quiz node and legacy value left over from counter-economics were removed.

## Known limits
- Value icons for the original nine categories that I did not create are unchanged; I could not compare against the live NeoValues site's current value list.
- PNG export needs the site served over http(s); opened as a local file the browser blocks it.
- Only the English text is complete for descriptions of the newest values; names are translated in all five languages and fall back to English where a translation is missing.
