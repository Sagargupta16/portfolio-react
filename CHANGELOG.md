# Changelog

All notable changes to this project are documented here. Follows [Semantic Versioning](https://semver.org/).

## [4.33.2] - 2027-01-01

### Fixed

- In Reduced motion the Forward Deployed Engineering card's engineer sits in the open seat instead of the card's corner, and the MLOps gate bar stops where it does in Full.

## [4.33.1] - 2027-01-01

### Fixed

- The Forward Deployed Engineering card rests on its finished picture like the other six, so Reduced motion no longer shows it half empty.

## [4.33.0] - 2027-01-01

### Changed

- The other five Focus Areas cards are redrawn like the Infrastructure as Code one: tall beside the copy on desktop, wide above it on phones, so each scene fills its panel. They rest on the finished picture, also in Reduced motion.
- Landing Zones shows a new account joining its OU, the SCP sweep and a Security Hub finding being fixed. Cloud Networking adds the firewall lanes and the data center link. MLOps follows drift back to retraining, AI Agents shows the tool call, the change and the hook, and Full-Stack shows one new row reaching the table, the page and the phone.

## [4.32.1] - 2027-01-01

### Fixed

- The GitHub calendar answers hover and tap from its first frame. It used to start listening a moment after the days appeared, which also made its test fail at random and could block a deploy.

## [4.32.0] - 2027-01-01

### Changed

- Project covers fill their frame: the scenes are a tenth larger and the bottom fade starts lower. Experience scenes grow a little too.
- The Zero-Downtime Deploys cover shows users, both ALB listeners, the canary's share of traffic and the lit route moving between target groups.
- The Container Pipeline cover shows jobs with steps, the image's layers in ECR and ECS tasks rolling one at a time.
- The About portrait is redrawn from his photos in the same comic style, with his own hair, beard and skin tone. The mascot and the footer figure take the same skin tone.
- The Infrastructure as Code card's scene is drawn tall beside the copy and wide above it on phones, so it fills its panel.

### Fixed

- The GitHub Stats Card cover's green dot no longer covers the word STREAK, and the Flappy Bird pipes no longer cross the labels.

## [4.31.1] - 2027-01-01

### Fixed

- The contact form refuses an email address that cannot receive mail: a domain with no mail server, or a Gmail name under 6 characters. Only the domain is looked up (`dns.google`), and a failed lookup lets the message through.

## [4.31.0] - 2027-01-01

### Added

- **Skills lead to projects.** A skill used in a project shows how many use it, and pressing it opens Projects filtered to that skill, with a chip to clear it. Five Focus Areas cards link to their related projects the same way.
- Experience cards say how many projects the details hold.
- The LeetCode card shows the best contest rank.

### Changed

- **The page is shorter on phones.** Projects shows four cards and a Show all button.
- **News leads with merges and launches.** Three or more accepted answers in a row fold into one line that opens in place.
- Stats, News and Contact are as wide as the other sections.
- The quick facts in About sit under the portrait on desktop, so the section fits one screen.
- Scheduling a chat comes first in Contact, and GitHub and Instagram share a row.
- The motion and back-to-top buttons stay beside the content on desktop, where the motion label folds to its icon after the hero. On phones and tablets both step aside while you scroll down.
- The last project card fills its row when it would stand alone.
- The certification count says "active", and the expired certification is dimmed.

### Removed

- The Competitive programming row in Stats. It repeated what the LeetCode and GeeksforGeeks cards below it show.

### Fixed

- Certification names and dialog titles no longer cut off, and the Experience dialog keeps its dates on phones.
- The role under the logo fits on one line on phones.
- Contact stacks on tablets, where the side by side layout cut off every address.
- A comma after a tooltip term no longer wraps to the next line alone.

## [4.30.0] - 2026-12-31

### Changed

- **Agent Recipes is one project now.** The repos behind Claude Code Recipes and Agent Recipes were merged into one, so the two cards became one: 66 recipes for any coding agent, 32 of them as installable skills. Its cover sends the prompt to Claude Code, Codex and Cursor.

### Removed

- The Claude Code Recipes card and its cover scene.

## [4.29.1] - 2026-12-31

### Fixed

- Three advisories in development tools: `minimatch` goes from 11.0.19 to 11.0.31 and `glob` from 15.0.9 to 15.0.20. Neither is part of the site that visitors load.

## [4.29.0] - 2026-12-31

### Added

- **tidemark is in the projects,** in Agents & Skills next to farrier: a Claude Code plugin that shows how far along each request is and about how much time is left. Its cover scene shows the box above the prompt at work. Steps fill the bar, the time left shrinks, and a request typed meanwhile waits as the next one.

### Fixed

- Claude Skills lists six plugins from their own repos, not five.

## [4.28.0] - 2026-12-30

### Changed

- **The nav shows where you are at every width.** On phones the bar has a wide button that names the current section, next to Contact Me, and it opens a numbered map of the whole page with Search and How it's built below. Tablets from 768 px get the desktop links instead of the menu button. On desktop the links sit beside the logo, and More adds the name of the section on screen ("More / Stats").
- **Project wording reviewed against each repository.** Tour Vibes, Brainstorm Verse, Orbit and Kinfolk now describe what the apps do today, and the four Unity games name what they contain instead of generic features. Titles and `?project=` links are unchanged.

### Removed

- Four projects that are unfinished or do not work well enough to show: Stock Market Prediction, Lingua Connect, MCA NITW Website and Sagas, with their cover scenes.

### Fixed

- The nav marks the right section after a jump to the end of the page.
- The bar is opaque once content scrolls under it, keyboard focus no longer hides behind it, and closing the command palette returns focus to where it was.
- Shared Workflows is called by 9 repositories, not 10.

## [4.27.0] - 2026-12-30

### Changed

- **Projects are grouped by what they are.** The chips are Featured, Agents & Skills, Cloud & DevOps, Apps, Tools and Learning, in place of Community, Collab and Others. Each record in `projects.json` carries one `group`, and `pnpm validate:data` rejects a missing or unknown one. Featured is a pick on top of the groups, so a featured project also shows in its own group, and any project with a team shows it on its card. The Markdown view (`index.md`) uses the same groups.
- orrery is a featured project; SelfHub moved to Agents & Skills.
- **Two projects have clearer names**, and their repositories follow: Blue-Green AWS Terraform is Zero-Downtime Deploys (`zero-downtime-deploys`), and AWS DevOps Infrastructure is Container Pipeline (`container-pipeline`).

### Added

- **Six projects with their own cover scenes:** foreman, farrier, zoetrope, Awesome Agent Skills, craftsmanship and Confab.

### Fixed

- Switching the project group after scrolling no longer leaves the old group's off-screen cards on the page. The off-screen pause now holds loops only, so a leaving card's exit can finish.

## [4.26.7] - 2026-12-28

### Added

- **Simple Analytics badge.** The legal lines of the footer end with the text badge of Simple Analytics, which its free plan requires; without it the dashboard, API and exports of the site stay locked.

## [4.26.6] - 2026-12-22

### Fixed

- **Three cover scenes match their projects again.** Instagram Autopilot shows a release queue publishing its next finished Reel (it showed a swiping carousel), Bedrock Multi-Model MCP compares Claude, Nova Pro and DeepSeek (Llama 4 left the server), and Code Arena submits to its judge (Judge0 went with the retired backend).

## [4.26.5] - 2026-12-22

### Changed

- The two TFC memberships are named: Serverless and NGDE.

## [4.26.4] - 2026-12-22

### Changed

- **Experience wording.** The role bullets and case studies follow the current resume, say what was built first, and no longer repeat each other. The positions of responsibility name the work done in each team.

## [4.26.3] - 2026-12-22

### Changed

- **Wording pass over the project cards, features, contribution titles and News.** Dashes used to join sentences, "+" for "and", arrows, sales phrases and leftover "Fix:" prefixes are gone. Facts are unchanged, and so are the headline, taglines and About.

## [4.26.2] - 2026-12-22

### Changed

- The AWS role lists the internal AI agents under Programs & Recognition.
- TFC roles read 7x Ambassador and 2x Member. The Stats highlight that counted communities shows the memberships instead.

## [4.26.1] - 2026-12-22

A fact check of every section against its live source: the released resume, Credly, LeetCode, GitHub and each project's own repository.

### Changed

- **Location and dates follow the resume.** Bengaluru on the profile, the current AWS role and the page metadata (the 2024 internship stays Hyderabad). Two engagement date ranges and the lead bullets of the current engagement match the resume released on 2026-12-21.
- **Project cards match their repositories.** Counts, tool lists, model names, dates and features that had moved on were corrected, among them the three aws-samples solutions, Ledger Sync, LeetCode Rating Predictor, Bedrock Multi-Model MCP, ITR Agent, orrery and svg-forge. Deploy Guide links to its site.
- **News dates.** SelfHub, MCP Toolkit, Awesome MCP Servers, the plugin marketplace and Ledger Sync carry the month they were first published.
- **Names and grammar.** Amazon Bedrock, Amazon Q Developer, `terraform test`, MCP and OOP are written the way their owners write them; past roles are in the past tense; missing articles and filler words in the experience bullets are fixed. Kubernetes joins the DevOps skills, as on the resume.
- **Synced data.** Five accepted discussion answers with their News items, six project versions, stars and LeetCode solved counts.

### Fixed

- **CI and deploys work again.** New advisories against `cross-spawn` failed the dependency audit from 2026-12-21, which also held back the redeploy that carries the new resume. `cross-spawn`, `glob` and `minimatch` are pinned to patched versions.
- **News titles end on a whole word.** The weekly sync cut long titles at a fixed length, sometimes mid-word.

## [4.26.0] - 2026-11-26

The open source block in Projects no longer grows with the lists behind it.

### Changed

- **Open source digest.** The block was one card per item, all of them always shown: 70 cards, 7,542px tall on a 375px phone (half of the Projects section) and 2,727px at 1280px. It is now one card of a fixed height: a row of group chips with their counts (Merged, Under Review, Community Impact, Accepted Answers, Discussions), the five newest rows of the selected group, and "Show all N". It measured 600px on a phone and 419px at 1280px with 77 items and the same with 84, so it stays that size as the lists grow.
- **The whole list is in a sheet.** "Show all" opens the same kind of sheet the project details use, with the group chips, every row of the group and a search over repo and title. While a search is typed each chip shows how many rows match in its group. The first Escape clears the search, the next closes the sheet.
- **Rows instead of cards.** A row is the group icon, the repo, the title and the external arrow. The per-card status chip is gone because the group already says it, and with it the `contribution_status` and `discussion_status` copy keys. New copy sits under `projects.open_source_digest` in `data/sections.json`.
- **The sync keeps discussions in order.** `scripts/sync-live-data.js` now keeps `community_discussions` as two runs, accepted then helpful, each oldest first: newly accepted answers are added oldest first (they were added newest first within a week's batch), and a discussion whose status changes moves to the end of its new run. The page reads a run backwards to show the newest.
- **Synced data.** Two upstream PRs merged (terraform-aws-modules/terraform-aws-s3-bucket#416 and terraform-aws-modules/terraform-aws-dynamodb-table#117), 14 newly accepted discussion answers with their News items, five project versions, the LeetCode solved counts and the GitHub pull request count.

### Removed

- `ContribCard.tsx`, `ContribSection.tsx`, `DiscussionCard.tsx` and the `.contribution-*` card styles.

## [4.25.0] - 2026-11-19

The footer is rebuilt around a picture that plays above it, and the visitor can change the picture.

### Added

- **Four footer scenes, switchable.** Rooftop is the default: him at the centre of a city rooftop at night with friends around him, eight of them on wide screens and four on phones, plus a figure in a blue hood for the visitor. Rush hour: he stands still while a night street passes; scrolling speeds it up or winds it back, and when the scroll rests the street freezes like a photo. Pictionary: a board draws four doodles, the seated players guess, the visitor can guess with the three chips, and the last doodle flies to the email control. Around me: a ring of friends hopping round him. The names come from `footer.scenes.<id>.name` in `data/ui.json`.
- **A scene switcher** under the picture: previous arrow, one dot per scene, next arrow and the scene's name. On a touch screen a sideways swipe on the picture switches too. The choice is kept in `localStorage` under `portfolio-footer-scene`; a missing or unknown value means Rooftop, and nothing rotates by itself.
- **Each scene answers the email control.** A hold, a copy or a slide to email has its own reply in every scene: on the rooftop the visitor's figure walks over to him and the roof cheers, in Rush hour the street slows and the copy takes the photo, in Pictionary he winks, and in Around me the visitor hops into the ring beside him and everyone cheers.
- **`VariantSwitcher` and `useStoredChoice`.** `src/components/ui/VariantSwitcher.tsx` is a generic option switcher and `src/hooks/useStoredChoice.ts` remembers one choice out of a fixed list, so another section can offer more than one version of itself later. No other section uses them yet.
- **Footer art.** 25 AVIF files under `src/assets/footer/` (about 1.6 MB together; a scene loads only the strips it shows): sprite strips for ten people and two painted backdrops. His own figure comes from his own pose sheet; the other nine are invented people made on 2026-11-19 with Stability models on Amazon Bedrock. `src/assets/footer/README.md` records where each file came from.

### Changed

- **The footer, top to bottom:** the picture, the switcher, his end line, the email control (hold to copy at 768px and wider, slide to email below), three icon-only social links, the copyright and the AWS disclaimer. The konami easter egg stays.
- **Scenes are plain DOM modules, not React components.** Each one is built with CSS and Web Animations behind one contract (`src/components/layout/Footer/scenes/types.ts`) and is its own lazy chunk (`scenes/registry.ts`). Nothing of a scene loads until the footer is about one screen away. Every scene fills the same box, 360px tall at 768px and wider and 300px below, so switching never changes the footer's height. Off screen a scene holds its timers and animations. In Reduced a scene shows one composed still, and the swap between scenes is instant.

### Removed

- From the footer: the brand block, the SITE and SOCIAL link columns, Download CV, the live Web Vitals readout, the status bar (the clock, the visitor's time gap and availability), the "Built with" strip, the build stamp and machine links, and the teal fade. `index.md`, `llms.txt` and `rss.xml` are still generated at build.
- What only they used: the `web-vitals` dependency, `src/utils/timeGap.ts`, the `vitals` and `build` "How it's built" pins, their footer copy keys in `data/ui.json`, and the build-time defines in `vite.config.js`.

### Fixed

- **Project covers reveal on scroll.** The scroll-driven reveal added in 4.12.0 never played. The card's `overflow: hidden` made the cover's `view()` timeline follow the card instead of the page, and production builds lost the rule: the minifier folded `animation-timeline` into the `animation` shorthand, which browsers drop. The card now clips with `overflow: clip` and the timeline sits in a rule of its own, so each cover opens from its inset as it scrolls in. Reduced still skips it.
- **Reduced no longer breaks Projects.** With a live reveal, switching to Reduced threw in `useFreezeAnimations`, which set a time on a scroll-driven animation, and Projects showed its error fallback. The freeze now skips scroll-driven animations.

## [4.24.2] - 2026-11-18

### Fixed

- Project addresses now reopen the selected details, including older links copied after scrolling from another section. Moving Back or Forward to a history entry that names a project reopens its details; opening and closing a project replace the current entry rather than adding one. On mobile, opening search dismisses the navigation menu so the destination is visible.
- The PDF viewer enlarges pages at 125% and 150%. If a page or its manifest fails to load, the viewer falls back to the text CV when available.
- The GitHub contribution calendar exposes each date and its count through a keyboard-accessible day picker.
- The weekly data sync updates the profile highlight alongside a new LeetCode peak. An incomplete refresh adds its changes on top of an open update pull request instead of rebuilding it, so the pending values from the source it missed stay.
- The build tools now reject the repeated glob syntax affected by GHSA-fc5q-39xc-vjpf. CI verifies the local `picomatch` patch against every installed copy while auditing all dependencies.

## [4.24.1] - 2026-11-17

A whole-repo bug hunt on 4.24.0 kept 45 findings after a refute pass; this release fixes the 40 that live in this repo, plus the two internship titles. The other five are repository settings, hosting headers, analytics consent, one teammate's link and the latex-resume count, which stay with their owners.

### Fixed

- **About quotes the synced numbers.** The About lines wrote 5 active AWS certifications, the 2166 peak, top 1.1%, 1800+ problems and 107 contests by hand, so they drifted from the Stats band after a sync. They are placeholders now (`{active_aws_certs}`, `{lc_peak}`, `{lc_top}`, `{problems_solved}`, `{lc_contests}`), filled from `data/achievements.json` by `scripts/lib/about-facts.js` on the page and in the machine view. A certification counts as active through its expiry day, so the count drops on its own when one lapses, and `pnpm validate:data` rejects an unknown placeholder.
- **Internship titles say intern.** The AWS internship reads "Professional Services - Intern" (it was "Associate Professional Services - DevOps") and the Ikarus-3D one "Software Developer - Intern", on the Experience cards and in their News lines.
- **Orrery has its Live link** (`sagargupta.online/orrery/`), so it also reaches the hero's latest line, and the icon count from its README (18,300).
- **An edit after a slow send is no longer lost.** After the 15-second notice the fields stayed editable, so a changed message was never sent while the confirmation said it was. The fields are read-only until the request settles.
- **Hold-to-copy from the keyboard.** A quick Enter or Space on the footer email did nothing; it copies at once now, like a click.
- **Phones.** The command palette list stops above the on-screen keyboard. The error toast sits at the top instead of over the Send button. Long badge names show three lines on touch screens. News text on unlinked rows is no longer clamped, and clamped rows open on hover and keyboard focus. The News filter counts read at full muted contrast. The footer, status bar, About and compare-caption grids use `minmax(0, 1fr)` tracks.
- **CV viewer.** Its fetches time out after 10 seconds instead of showing "Loading" forever.
- **Data checks.** `pnpm validate:data` rejects impossible dates (2026-13-05, 2026-02-30) and a LeetCode record missing a field the tiles read.
- **Live-data sync.** Every request times out after 20 seconds, an error status is reported before its body is parsed, an empty GitHub answer keeps the stored numbers instead of writing 0, each skipped source shows as a warning on the run, and accepted-answer news is dated by when the answer was accepted. A run of either sync that finds nothing new closes the stale sync PR and keeps its branch.
- **CV build.** A failed download of the resume sources is retried once, then reported as a warning on the run instead of dropping the web view silently. A `\href` keeps its link only for an `https:` or `mailto:` target.

### Security

- Renovate waits 3 days before taking a new release; security fixes still land at once.
- The deploy job's checkout no longer keeps the workflow token on disk.
- The contact form passes EmailJS `blockHeadless` and a 10-second `limitRate`.

### Changed

- **Dependencies.** pnpm 12.21.0, now named only in `packageManager` (the workflows read it from there); `engines` asks for Node 26, which CI runs; jsdom 31, Vite 8.3.8, Motion 14.14.0, Tailwind 4.3.5, ESLint 10.15.0, typescript-eslint 8.72.2, lucide-react 1.73.0, Prettier 3.10.1, `@eslint-react/eslint-plugin` 5.30.3 and the remaining patch releases. `pnpm outdated` is empty.
- **Tokens.** `--color-accent-cyan` and `--color-accent-purple` are `--color-accent-blue-light` and `--color-accent-sky`, the colours they held. Three hex literals use their tokens, and the Stats caption reuses `CAPTION_STYLE`.
- **Code.** 12 exports with no importer are module-local, and `getCodingPlatformStats` returns one shared empty record.
- **Docs.** README and the sync workflows describe the bot PR's CI as it runs now and the schedule as GitHub runs it (about twice a day). The 4.24.0 entry carries its release date.

## [4.24.0] - 2026-11-17

A polish pass over four of the plainest sections and two page-wide flaws. Checked on the production build at 375px and 1280px, in Full and Reduced; EmailJS was answered inside the browser, so no message was sent.

### Changed

- **Stats.** Every Stats band tile (20, in five groups) carries a small flat figure drawn from its own number: 7 dots for 7x TFC Ambassador, the real 107-contest rating line peaking at 2166, a 49-cell grid with the 11 featured projects filled, one bar per repository for the stars. The figures draw in once when the tile scrolls into view; Reduced shows them finished.
- **Achievements.** Certification and learning-badge names run to two lines of whole words, with the full name in a flat tip on hover and keyboard focus (it was already in each link's accessible name). Every badge reads the same height: the art box is scaled per issuer from the measured artwork bounds, so the HashiCorp shield no longer looks bigger than the AWS hexagons. The measured heights live in one table (`src/pages/achievement/badgeArt.json`), and `pnpm validate:data` fails when a synced badge's issuer has no row, so a new issuer from the Credly sync cannot render off size unseen.
- **News.** Titles wrap to two lines on desktop instead of ending in an ellipsis, rail nodes are brighter and take their type's tint, and the nodes pop in down the rail once. The type tints are all blues now (the certifications type was indigo).
- **Contact.** The cards' left borders are one blue; brand colours stay on the icons. Fields focus with a crisp blue border and underline. A successful send plays a short `git push` log (`data/sections.json` `contact.sent.log`) before "Message sent!", and "Send another message" stays inert until it is visible.

### Fixed

- **The floating stack tiles no longer overlap.** The six tiles on each side moved at six different scroll speeds in a 60px flank, so faster ones slid through slower ones: on 4.23.1 tiles overlapped in 54 of 57 scroll positions (up to 8 pairs at once), now in 0 of 57. Each side shares one speed, and the sides differ.
- **The background beams no longer cut through content.** Over the 1152px content column they drop to 30% and ramp back to full strength across the flanks (over the whole flank where it is narrower than 80px, as at 1280px), so they stop crossing News rows, card gaps and form fields; on phones, where the column fills the screen, they stay at 30%.

## [4.23.1] - 2026-11-09

Every piece of state that described one lifecycle with several flags now holds it in one value whose type lists the states, which fixes two screens that could show two states at once. Checked on the production build in Chrome with EmailJS, the CV files and the clipboard stubbed in the browser, so no message was sent.

### Fixed

- **A late send no longer leaves the timeout toast on the confirmation.** EmailJS cannot be aborted, so after 15 seconds the form says the send is taking too long and lets the request finish. When that request then went through, "Message sent!" appeared with the red "Sending is taking too long" toast still on screen (reproduced on 4.23.0 with a send answered after 18 seconds). The form's five flags (status, loading, toast, confirmation, sender name) are one `SendState` now (`src/pages/contact/sendState.ts`), and a late success replaces the error, toast included. Invalid email, dismissing the toast (the inline error clears 300 ms later), editing a field, a failed send, a fast send and "Send another message" behave as before.
- **The CV toolbar no longer says "Loading..." for a loaded CV without a version.** The label read "still loading" from the version being missing. The manifest and cv.json are each a `LoadState` now, so a CV parsed without a version tag shows no label. A missing cv.json, a missing manifest and a page image that fails behave as before.

### Changed

- **One copy control.** The project link, the palette's email row and the footer's hold-to-copy share `useCopyFeedback` (`idle`, `copied`, `failed`, back to idle after the feedback), replacing two copies of the same timer code and the footer's `copied` and `failed` booleans. Measured with the clipboard allowed and blocked: same labels, same timings, and a blocked hold still empties the ring at once.
- **One loading type.** `LoadState<T>` (`src/types/loadState.ts`) serves the CV viewer and the contribution heatmap, which had its own copy.
- **Scene clock.** Its `decided` and `active` flags are one mode (`sampling`, `clock`, `frames`). On a screen running above 85 Hz the cover loops still update 60 times a second, and at 60 Hz they follow the display.
- **CONTRIBUTING** says when state should be one typed value and when plain `useState` is right.

## [4.23.0] - 2026-11-05

Experience, Positions of Responsibility and Education are rebuilt on one card that follows the project and service cards, at the full page width, and the Experience details view uses the wider screen. Checked on the production build at 1280px, 1024px and 375px, including a resize across the phone breakpoint and a live Full/Reduced switch.

### Changed

- **Full width.** Both sections use the 1152px column of About, Skills, Projects, Services and Achievements, so their headings and cards line up with the rest of the page (they sat in a 960px column).
- **One card, built like the project and service cards.** Every role, position and degree renders the same row (`TimelineEntry`: date column, node, card; the dates go on top on phones) and the same head (`EntryHeader`). Art runs edge to edge in a tinted column on the right, like the service art: a role's scene, or for a position or degree its Skills or Coursework chips, so all nine cards have the same shape. Below 1024px the scene becomes a strip across the top, like a project cover, and the chips move into the card body. The cards take the project cards' 24px body (20px on phones), 20px titles, 14px summaries, neutral mono chips and the border light that follows the pointer. The two sections used to disagree in 12 places: the logo, the name, the role or degree line, the right side of the card, the employment label, body text, the indent, chips, the expand control, the place format, the phone card and the phone date row.
- **Logos.** Every organisation sits on the dark 44px tile of the floating stack tiles instead of a white plate. The NITW, DAVV and Kids Garden marks carry their own light field; the Happy Days lockup is too wide and too dark for a tile, so the tile shows a cut of the school's own rainbow emblem (`happy-days-school-mark.svg`) with its dark detail lightened.
- **Labels.** The employment type and the CGPA share one slot: right of the name on desktop, under the title on phones. The CGPA is a labelled pill ("CGPA 8.38", label in `sections.json`) instead of an unlabelled 30px number in a green box, and its digits still roll in. Role titles now fit on one line on desktop.
- **Dates and places.** Months are cut to three letters ("Sep 2021"), the start date leads at 15px, and places read City, Country everywhere ("Warangal, India"); the two Positions of Responsibility entries gained "India" in `experience.json`.
- **Colour.** The Education rail, nodes and start dates use the Experience blue, and achievements open in blue instead of amber, which stays with LeetCode. The Responsibilities disclosure gains an icon like the achievements one, and its bullets follow the service cards.
- **Coursework.** Class X now lists its CBSE subjects (Mathematics, Science, History, Geography, Political Science, Economics, English, Sanskrit) and Class XII adds Physical Education and English Core to Physics, Chemistry and Mathematics, as in the CBSE schemes of studies for 2015-16 and 2017-18.
- **Details view.** On desktop the Experience details dialog is up to 1024px wide (it was 720px): several engagements sit two to a row and a lone engagement spans the width, and the contributions and recognition lists use two columns. `ModalShell` takes a `maxWidth`; the project and CV dialogs keep 720px. On phones an engagement's date drops under its name instead of squeezing the name onto five lines.

### Dependencies

- @tailwindcss/vite and tailwindcss 4.3.4, lucide-react 1.67.0, @vitejs/plugin-react 6.2.1, vitest 5.1.0, globals 17.14.0, pdf-to-img 7.0.2 and rimraf 6.1.4; `pnpm outdated` now lists nothing. pnpm/action-setup is pinned to v6.1.1, which adds pnpm 12 support; every other workflow action was already on its latest release. TypeScript is unchanged: `tsc` already runs 7.0.2, the latest release, and the 6.0.2 alias stays for typescript-eslint, whose latest release (8.72.1) supports TypeScript below 6.1 only.

### Fixed

- **Skills no longer vanish after a motion switch.** Switching between Full and Reduced while the Skills section was already on screen left the chips invisible: Full to Reduced showed 0 of 46 chips in view, Reduced to Full 78 of 170. Each category reveals once when it scrolls in, and the layout it switches to (moving rails in Full, a wrapped grid in Reduced) mounted after that reveal and stayed hidden. The category is now keyed on its layout, so a switch remounts it and the new chips reveal; both directions show every chip (46 of 46, 170 of 170). The bug predates 4.22.3: the 4.22.2 build fails the same way.

## [4.22.4] - 2026-11-02

The first load is 12.7 kB smaller (5.4 kB gzipped). The nav, the hero and the fixed controls read a few fields of `personal.json`, `ui.json` and `sections.json`, and a JSON import always lands whole, so the entry chunk carried the copy of every lazy section too: About, Stats, the footer, the command palette, the CV viewer and every section's headings. Measured on the production build in Chrome, every text node and accessible name on the page matches the previous build at 1280px, and the first screen and the phone menu match at 375px.

### Performance

- **The first screen ships only the copy it shows.** A build-time plugin (`copyShellPlugin.js`) slices the fields the entry reads (name, role, hero copy, nav labels and blurbs, skip link, loading and error states, the motion control) out of the three files and serves them as `virtual:copy-shell`, read through `@data/copyShell`; the hero's latest line reads it too. The lazy sections keep importing the full files through `@data/personal`, `@data/ui` and `@data/sections`, which now load with them. The entry chunk fell from 99.44 kB (34.94 kB gzip) to 86.71 kB (29.50 kB gzip). The fields are listed once in `copyShellSlices.ts` and the shell types come from that list, so an entry module that reads a field left out fails type-check.
- **A guard keeps it that way.** The build fails if the entry chunk, or a chunk it imports statically, carries the full `personal.json`, `ui.json` or `sections.json` again.

## [4.22.3] - 2026-11-01

A review of the whole repo found issues that a visitor, a crawler or the data pipeline could hit. This release fixes them. The repo checks pass, and the affected flows were checked in a headless browser at phone and desktop widths.

### Fixed

- **Command palette.** Wheel scrolling over the list scrolls the list, not the page behind it, and Ctrl+K does nothing while another overlay is open, so the palette no longer opens hidden under a modal. Long `git clone` rows are ellipsized on phones, and the trigger is 44px on touch.
- **Contact form.** The red error toast no longer stays empty during a retry or after a successful send. A send that goes through after the 15 second wait now ends on the confirmation, a retry waits for it instead of sending twice, and the timeout message says the message may still arrive.
- **Smooth scrolling.** A stall of a second or more during a scroll no longer makes every later scroll jump in one step until reload, and a scroll whose target lands on a half pixel now finishes, so a nav jump moves focus to its section.
- **Motion setting.** Switching between Full and Reduced applies at once to everything already on the page, without a reload and without losing form drafts, filters or focus.
- **Annotations.** The palette pin stays on its button when notes are turned on mid-page, the mascot pin appears, a quote in the nav label no longer breaks the layer, and a pin's ping pauses while the pin is off screen.
- **CV viewer.** Sub-bullets nest under their bullet, TeX markup is gone, sections follow the resume order, the toolbar wraps on 360px phones, controls are 44px on touch, a failed load offers a reload, and the web view ends with the same disclaimer as the PDF and the site footer.
- **Layout and touch.** Hover styles no longer stick after a tap, the phone menu sits above the notes layer, the project search field no longer zooms on iOS, the Contact grid fits at 320px, the mascot no longer covers section eyebrows or titles on phones and the eyebrow number keeps its slash, the wide-screen stack tiles stay clear of the section headings from 1280px to about 1330px, the hero's stack tiles clear the status pill, the GitHub stat captions stay on one line at 375px and up, news text wraps at 320px, the 404 numeral is centred, and the 404 redirect knows the news section.
- **Motion.** The MLOps packet fades in from zero, the Flappy post no longer flashes, Arena's clip ids are unique per mount, the scene clock threshold moved to 85 Hz and pauses while the tab is hidden, counters follow the in-app setting, and keyboard focus lifts project cards.
- **Navigation and footer.** The phone menu no longer reopens when the window widens and shrinks back, a click on More after the pointer leaves and re-enters now closes it, and a mistyped time zone leaves out the footer clock lines instead of blanking the status bar.
- **Focus Areas and scenes.** The Forward Deployed Engineering art scales down to fit phones narrower than 354px instead of being cut off at both sides, engagement scenes inside the Experience modal load shortly before they scroll into view there as they do on the page, and the second packet in the LeetCode Rating Predictor, LeetCode Among Us and Ledger Sync covers stops exactly on its target.
- **Performance.** The stack field loads only for the layout that shows it, NumberFlow leaves the eager bundle, and contact cards and open-source rows no longer re-render on each keystroke. The hero's latest line is derived at build time, so the first load no longer downloads the projects data (about 21 KB gzipped). The phone stack tiles stop updating while the hero is out of view, scene loops that mount below the fold start paused and stay in step after a scroll away and back, and off-screen hosts share one visibility observer per margin.
- **Data pipeline.** The weekly syncs run their npm code with a read-only token in one job and hand the changed files to a second job that opens the pull request. The live-data sync makes about 18 fewer GitHub requests per run and never more than 8 at once, an answer that gets unaccepted moves back to helpful, and C1 control characters are stripped from titles. The data check rejects an invalid time zone, a project date not in the "September 2026" form, and malformed demo copy. The sync runs only from main, news keeps day order, discussion titles are cleaned, a malformed achievements file fails the run, GitHub stats checks always run, project titles and slugs must be unique, and the resume URL must be https.
- **TFC count.** The Programs line and the Highlights tile read 7x TFC Ambassador across 4 communities, plus NGDE Member (graduated) in Builder Experience: 5 communities in all. The NGDE Ambassador level graduated into the Member role, so it no longer counts as an ambassadorship (was 8x).
- **Machine-readable output.** llms.txt counts 12 merged PRs and notes the co-authored fix separately, and projects whose live value is `#` get no Live link.
- **Dependencies.** typescript-eslint, eslint, lucide-react and motion are updated, and overrides clear two dev-only advisories.

### Changed

- **Code structure.** Project demo copy (terminal scripts, blue/green captions, pipeline labels) lives in `data/projects.json` under `demos`; one `getAllProjects()` list replaces five hand-written ones; shared helpers live once (`scripts/lib/`, `SocialTiles`, `ContributionLink`, `formatCount`, the services `looping()` transition); the redundant `useMemo` wrappers around data getters are gone. Rendered output is unchanged.

### Docs

- README and CONTRIBUTING: the resume refresh schedule, the skill count, the asset folder in the tree, the cover example without the removed field, the new data checks, and the two-job sync workflows.

## [4.22.2] - 2026-11-01

The hero headline is two lines again, as the design intends, at every width from 375px up. The second line ("I build secure AWS platforms that scale.") was wider than the hero at 1280px and at 375px, so the headline wrapped to three lines. Measured on the production build in Chrome at 375, 768, 1280 and 1920px: two lines at each, with no horizontal overflow, and still two lines with every letter at the pointer effect's heaviest weight. The words are unchanged.

### Fixed

- **The dimmed headline line fits the hero instead of wrapping.** It keeps the headline size wherever it fits (40px of 41px at 768px) and shrinks only as far as the width needs: 47.5px at 1280px and above, 18.3px at 375px. The h1 is a size container and the line's font size is `max(1.125rem, min(1em, 5.6cqi))` (`HEADLINE_FIT_STYLE` in `heroMotion.ts`). The 18px floor keeps it above the 16px intro text, so below about 340px it wraps rather than shrink further.
- **Letter spacing on that line.** `.display-heading`'s -0.035em resolved to pixels at the h1's size and the smaller line inherited them (-1.12px on an 18px line, close to double the intended tightness); the line now sets its own -0.035em.
- **The hero column keeps its width.** It is `w-full` under its existing `max-w-4xl`, so it no longer depended on the long headline to stretch it; at 1280px the hero now fits above the fold down to the socials and the scroll cue.

## [4.22.1] - 2026-10-31

Design directions that were tried and dropped are written down, so a redesign pass does not propose them again. No change to the site.

### Added

- **Design directions already tried** in `CONTRIBUTING.md`: fourteen directions from 2026-06-14 to 2026-10-25, each with its date and what happened, from the premium-dark reskin and the story page to the hairline figures (#268) and the copy rewrite, plus the rule to pilot anything new on one surface, as an addition beside the current design.

## [4.22.0] - 2026-10-28

### Added

- **Forward Deployed Engineering focus area.** A new lead card opens Focus Areas: embedded with customer teams as the DevOps lead, end-to-end delivery from design to deployment, customer requirements to tested Terraform modules, enterprise and financial services engagements, three solutions published under aws-samples, and internal tech talks on Terraform testing and GitOps. It spans the full row on desktop with its list in two columns. Its scene runs left to right on a wide 160 x 80 canvas: the engineer takes the open seat in the customer team, a module fills line by line and passes its test, and the pattern travels out to SAMPLES.

### Changed

- **Focus Areas art is larger and clearer.** The art column widens from 150 to 200 px (400 px for the lead card) and every canvas scales 2.3x on desktop (was 1.8x) and 2x in the phone strip (was 1.5x). Scene labels render at the project covers' 8 px on every screen. Panels, lines and resting parts are one step brighter, and a faint dot lattice sits behind each canvas. The six existing scenes keep their mechanisms and timing.
- **Open source, caught up with GitHub.** PrefectHQ/prefect#23557 (merged 2026-10-24) and terraform-aws-modules/terraform-aws-s3-bucket#416 (under review) join the contributions; the Stats tiles now read 12 PRs merged upstream. The cursoragent sidebar thread (accepted 2026-10-27) joins the accepted answers (7), and five threads where the asker or another user said the reply helped or gave it a thumbs-up join the helpful ones: PicPeak, fastapi telemetry, two GitHub Pages threads and the fork workflow check.
- **News** adds the Prefect and atlantis merges and the new accepted answer.
- **Live data** from the weekly sync, re-run 2026-10-28: project versions (Kalchar 1.41.1, Ledger Sync 2.32.0, orrery 0.12.2, Kinfolk 0.6.1, this site 4.22.0 and twelve more), LeetCode solved counts, and GitHub pull request and language stats.

## [4.21.3] - 2026-10-25

An open tab no longer keeps the laptop busy. Measured idle in Chrome on a 240 Hz panel at 1440 x 900: the hero after one scroll through the page drops from 141 to 198% of a CPU core to about 70%, Contact from 136% to 50%, a fresh hero from 87% to 70%. The scene clock below takes Projects from 195% to 151%, Experience from 134% to 94% and Focus Areas from 137% to 108% (same build with the clock forced off).

### Fixed

- **Loops pause while out of view.** Sections, the hero, the footer, every cover, scene and Focus Areas slot, and the badge and skill rails hold their loops once they leave the viewport and resume where they stopped (`usePauseOffscreen`). Off-screen, Chrome had dropped the Credly badge rail from the compositor, and once Achievements had loaded it held a full core for the rest of the visit.
- **Smooth scrolling runs only while it scrolls.** Lenis asked for a frame on every display refresh even when idle, 240 a second on a 240 Hz screen; its loop now starts with each smooth scroll and sleeps when it settles (`useLenisOnDemand`). Wheel and link scrolls cover the same distance in the same time as before.

### Changed

- **Scene loops update 60 times a second on fast screens.** On displays above 75 Hz, the SVG parts of the project covers, experience scenes and Focus Areas art run on one shared 60 Hz clock (`utils/sceneClock`, `sceneDriver` on every infinite scene transition, `useSceneClock` in the three slots) instead of the display's rate: Chrome repaints the page for SVG loops on every refresh, 240 times a second on a 240 Hz panel. Pace and timing are unchanged; HTML parts, scrolling, hover and every other animation keep the full rate, and 60 Hz screens keep Motion's own loop.

## [4.21.2] - 2026-10-25

### Changed

- **The three AWS samples read as solutions he published.** "Published by AWS" becomes "published as a solution under aws-samples" (About: "Published three solutions under aws-samples") on the About line, the Highlights note, the experience bullets, the three project cards and their case studies, the Focus Areas bullet and the machine view; the project card badge reads "Published on aws-samples".

## [4.21.1] - 2026-10-25

### Changed

- **Highlights.** The upstream PRs tile gives way to LeetCode Guardian (2166 peak contest rating, derived from the LeetCode stats); the tiles read 3 AWS samples, 8x TFC Ambassador, 5 TFC communities and LeetCode Guardian.
- **Wording.** The Stats group heading reads "At AWS" and its first tile "Customer engagements"; the About subtitle says "Cloud consultant at AWS"; the Projects subtitle reads "Projects and samples"; the Full-Stack card is "Full-Stack Projects"; the education line spells out "NIMCET All India Rank 208" and uses the numeral 5; the AWS role and internship summaries read more directly with the same content.

## [4.21.0] - 2026-10-24

AWS work is described in general terms. Design and layout are unchanged.

### Changed

- **Experience, About, Stats and Services** describe AWS work in general terms; engagements are labelled by customer type, with 2 to 3 bullets and a short case study each.
- **Stats.** Highlights read 11 upstream PRs merged, 3 AWS samples, 8x TFC Ambassador (derived from the TFC line) and 5 TFC communities. Consulting impact reads Clients served, Years at AWS, Speaker certifications and Talks & AWS samples; the talks tile counts both talks through a `count` on their one line.
- **Programs.** The TFC line matches the TFC Hub: 8x TFC Ambassador across 5 communities (Generative AI, Agentic AI, GenAI/ML and Anthropic Claude in AI/ML, AWS DevOps Agent, Serverless, Connect and NGDE) plus NGDE Member (graduated). New: Senior Speaker Certification, a security content review qualification and AWS Jam content testing for re:Invent 2026 (DevOps and GenAI); the Training and Certification entry reads SME. The experience modal headings read "Samples, Reviews & Talks" and "Programs & Recognition".
- **Focus Areas.** The Services section is now Focus Areas ("What I work on"), its cards ask "Ask me about this", and the contact copy offers to schedule a chat; the site describes work, not a service for hire. The Cloud Networking card lists multi-account VPC and IP address design and Route 53 DNS across accounts.
- **Hero and experience copy.** One rotating hero line reads "Landing zones as tested Terraform."; the SageMaker sample bullets say the endpoints and the pipeline it publishes, without production or origin wording; the landing-zone scene draws one network hub.
- **Skills.** Added Network Firewall, AWS Backup, Systems Manager Patch Manager and Amazon Bedrock AgentCore (154 primary skills). CS Fundamentals, Soft Skills and Areas of Interest run as moving rails like the other categories, with their small chips.
- **Location** is Hyderabad, India on the profile, the AWS roles and the JSON-LD address.

### Added

- Footer disclaimer: "Personal projects and opinions are my own and do not represent Amazon or AWS."

## [4.20.0] - 2026-10-24

The 2026-10-24 audit sweep: every finding of the whole-repo audit (27 rows, 75 findings), the 89 open SonarCloud issues and the dependency backlog.

### Fixed

- **A failed lazy chunk no longer blanks the page.** A tab left open across a deploy points at hashed chunk files that are gone; pressing Ctrl+K then replaced the nav and every section with "Something went wrong". The command palette, build notes, CV viewer, footer, every project cover, demo and engagement scene now sit in their own error boundary, and a stale tab reloads once on `vite:preloadError` (`src/utils/chunkReload.ts`).
- **The page behind a modal no longer scrolls.** The lock set `body` overflow, which does nothing while `html` sets `overflow-x: clip`, and Lenis kept scrolling (10 wheel ticks moved the page 1,320 px behind an open project). `useScrollLock` now locks the root element and stops Lenis for the project, experience and CV modals and the phone menu; dialog scroll no longer chains to the page.
- **Escape closes one layer at a time**: a glossary card, then the palette or modal under it, then the More menu or build notes.
- Glossary cards open above modals instead of behind them.
- A shared `?project=` link keeps keyboard focus inside the dialog instead of on the section behind it.
- **Stats overclaim.** "Projects contributed to" counted every repo with any PR, including ones closed unmerged; it now counts repos with a merged PR: 11, 5 of them with 10k+ stars (was 18 and 8).
- **Tutorial origins are stated** (#259): Brainstorm Verse started from JS Mastery's Next.js Threads tutorial, and the four Unity games from a Unity 2D tutorial; each says what was added.
- npm-linked project cards show the version npm serves (skillcheck 0.2.5, ITR Agent 0.3.0); the weekly sync now reads npm's `dist-tags.latest` for them.
- Contact form: valid addresses such as `o'neil@example.com` are accepted, a stalled send stops after 15 s with a message, and dismissing the toast no longer wipes a newer error.
- Copying a link or the email shows "Copy failed" when the browser refuses, instead of nothing.
- Footer slide-to-email: the first tap after a drag is no longer swallowed, and its accessible name contains the visible label (the only Lighthouse failure).
- Skill categories read "CS Fundamentals" and "Areas of Interest" (title-cased from keys before).
- Reduced mode: line-drawing loops in 17 cover families, the MLOps service canvas and the engagement scenes rendered invisibly every frame; they now show their drawn state and stop.
- Experience bullets keep numeric order past 9 items.
- The Konami code accepts Caps Lock and a repeated first key.
- `scripts/resume-tex.js`: an unclosed environment in the resume sources fails the deploy step with the token name instead of looping forever.

### Changed

- **First-load JS is 160 KB gzipped, down from 198 KB.** The forced `icons` chunk is gone, so the 71 skill logos load with the lazy sections; the footer and the CV viewer load lazily.
- **Background loops run on the compositor.** The ambient beams, hero stack tiles, avatar ring, certificate float and skill breathe now animate `transform` strings (WAAPI) instead of x/y/rotate/scale on Motion's JS frameloop. The motion is the same.
- Service canvases mount only near the viewport, like the project covers.
- The hero headline's pointer weights read every letter's position once per frame, not once per letter after each write.
- The footer slide knob arms its drag only as the footer nears the viewport (a drag mounting measures the whole document), and the nav bar keeps its memo across scroll flips.
- Yellowtail and Bricolage Grotesque are preloaded, and the hero intro paints under the intro splash so LCP is recorded early. The splash is unchanged.
- About a third of `index.css` moved into the lazy chunks that use it (palette, CV view, case study, contact form, badge and skill rails, footer end note, slide control, glossary card, sheet handle).
- The skeleton shimmer animates a transform instead of `background-position`; the modal header drops its backdrop blur for an opaque fill.
- Project search defers the grid update while typing; the footer clock pauses while offscreen.
- **Copy lives in data.** Section titles, subtitles and More-menu blurbs (`data/sections.json`), the Stats band headings, labels and notes (`personal.json` `stats`), skill category labels (`skills.json` `categories`), glossary and build-note copy (`data/glossary.json`, `data/annotations.json`), every section's nav label and in-section wording (`sections.json`), the site chrome, from the nav and hero buttons to the footer, palette, CV viewer and error states (new `data/ui.json`), and the resume URL (`personal.json` `site.resume_url`). About 300 strings left the components; the rendered text is unchanged. Each service has a stable `key` that picks its icon and canvas. The validator checks every one. `llms.txt` and `index.md` now list the sections.
- **Tokens.** `BLUE_LIGHT`, `SKY` and `BLUE_PALE` replace the legacy `CYAN`, `PURPLE` and `PINK` aliases; new `BG_PRIMARY`, `BG_CARD`, `MEDIA_QUERIES.coarse`, `TOUCH_HIT_AREA`, `EASING.standard`, CSS `--ch-*` channels and `--ease-*` curves replace hardcoded colours, curves and durations. The muted grey is one value everywhere (`#8a97a0`, 6.4:1 on the background); the last cyan accents moved to sky.
- UI labels are at least 11 px, and small controls get a 44 px touch hit area on coarse pointers without changing how they look.
- The scene kit shares its base gradient, colours and helpers (`backAtFor`, `smoothstep`, `pct`) across the cover families; 52 unused exports are gone. Four stores share `createStore`, three scroll listeners share `useScrolledPast`.
- A Content Security Policy meta tag lists every runtime origin (build only).
- **Automation.**
   - Credly sync opens a `chore/sync-credly` PR instead of pushing to main. It refuses to write fewer badges than are stored, and follows pagination.
   - Both bot PRs dispatch CI, so they get a `ci` check.
   - CI/CD can be dispatched by hand or by a `resume-released` event, and a 6-hourly check redeploys when latex-resume publishes a new tag.
   - Deploys are never cancelled by a newer run.
   - The resume step uses the workflow token and fails when the tag cannot be resolved.
   - The dependency audit covers every dependency.
- **Live-data sync.** Versions only move up, and a rate limit skips a project instead of downgrading it. Each GitHub stat has its own 5% gate. Stars are applied per repo. Both sync scripts format their JSON with prettier.

### Removed

- `gh-pages`, the `deploy`/`predeploy` scripts and the `homepage` field (CI deploys with `actions/deploy-pages`), and the `esbuild` devDependency (Vite 8 minifies with Oxc).
- Dead CSS custom properties and theme tokens.

### Dependencies

- Latest everywhere: motion 14.6, React 19.3, @emailjs/browser 5.0.3, lucide-react 1.61, Lenis 1.3.27, Vite 8.3.5, Vitest 5.0.5, ESLint 10.13, typescript-eslint 8.72, jsdom 30.1.3 and the rest. The `undici` override floor is 8.12.2 and `zod` is pinned to `^4.6.6`, so `pnpm audit` reports nothing.

## [4.19.1] - 2026-10-21

### Changed

- Two project repositories were renamed, so their links follow: Blue Green AWS Terraform now points at `Sagargupta16/terraform-aws-ecs-blue-green` (projects and news) and AWS DevOps Infrastructure at `Sagargupta16/farm-stack-aws-ecs`. GitHub redirects the old URLs; titles and slugs are unchanged, so the profile README cards keep their names.

## [4.19.0] - 2026-10-19

### Added

- **Third AWS sample** (featured project 61, `AgentCoreScene`): [sample-agentcore-harness-agent-terraform](https://github.com/aws-samples/sample-agentcore-harness-agent-terraform), a skills-based agent with governed MCP tools on Amazon Bedrock AgentCore, deployed with Terraform. It has a case-study brief, a cover scene of its gateway mechanism (calls pass or are denied by the Cedar policy), a news item, and an experience publication entry.

### Changed

- The About specialization line and the Stats "AWS samples" highlight now say three. The validator derives the highlight from the aws-samples project count, so the two cannot drift.

## [4.18.2] - 2026-10-18

### Fixed

Facts brought in line with the 2026-10-18 resume fact-check (latex-resume `docs/FACTS.md`) and live data.

- **Publication wording.** An item with no public record no longer reads as published.
- **Peer reviews.** A review count with no public record is gone: the entry reads "Peer reviewer for AWS Prescriptive Guidance patterns" and is typed as a program, not a publication. The Stats tile it fed counts talks and samples, and its note says "Authored or presented at AWS" instead of "Published org-wide at AWS".
- **Location.** The profile, the current AWS role and the JSON-LD address were updated.
- **Kick Start.** "Google Kick Start '22 Top 5%" became "Rank 1289 in Google Kick Start '22 Round E": the certificate shows the rank only.
- **LeetCode Rating Predictor.** The case study no longer quotes the retired 7.84 test MAE (a random record split that leaks users). It now gives the repo's backtest: fixing the participant-count train/serve skew cut MAE from 38.76 to 12.46 on 57 contests.
- **Claude Cost Optimizer news item.** Dropped "cuts costs 30-60%": the repo's README quotes no typical saving.
- **Star counts.** Every open source entry re-measured on 2026-10-18 (Airflow 47,203, lucide 25,125, Prefect 24,036, awslabs/mcp 9,791, Feast 7,337, agent-plugins 924, and the rest). News items for lucide (25K) and awslabs/mcp (9.8K) match.
- **LeetCode split.** Medium solved is 684 (live GraphQL); rating 2165.70 still shows as 2166, equal to the peak.

## [4.18.1] - 2026-10-18

### Fixed

- AWS Organizations Governance sample: "six Organizations policy types", not "all six" (the AWS Organizations user guide now lists 13 types), and 20 policy documents, not 21 (counted from the repo's `policies/` folder). The project card, its case study and the terminal demo all changed.
- SageMaker MLOps sample: the Lambda functions do change the endpoint (they create endpoint configurations and call UpdateEndpoint to roll approved models out), so "never mutates infrastructure" is gone. A2I review is marked optional on the experience entry and the MLOps service card, since the sample ships it off by default.

## [4.18.0] - 2026-10-18

### Added

- Four community projects, each with its own animated cover scene showing the repo's real mechanism:
   - **orrery** (57, `DiagramScene`): YAML spec to an auto-laid-out diagram with official cloud icons, packets on the edges and numbered steps.
   - **svg-forge** (58, `ForgeScene`): the Claude Code plugin's generate, validate and contact-sheet loop for animated SVGs.
   - **agent-brain** (59, `BrainScene`): three agent hosts sharing one markdown memory where facts are corrected or withdrawn, never overwritten. The October news item now has a project card to match.
   - **Shared Workflows** (60, `WorkflowScene`): 11 repos calling one library of seven reusable GitHub Actions workflows with a one-line `uses:` reference.

- **Project status and version.** Every project record has a hand-set `status` (`active`, `beta` or `complete`) that shows as the first chip on its card and in its detail view: Active is a solid blue dot, Beta a sky ring, Complete a muted ring. Active and beta projects also show their version, which `sync-live-data.js` refreshes weekly from the higher of the latest release tag and the root manifest (`package.json`, `pyproject.toml` or the Claude plugin manifest). The validator rejects any other status and any version that is not bare semver. Breakdown: 27 active, 1 beta (MCP Toolkit), 20 complete.

### Changed

- **Project copy refreshed against each repo** (59 edits across 31 projects, every number re-measured from the repo). Highlights:
   - Ledger Sync now lists Neon PostgreSQL.
   - Code Arena runs code through Judge0 CE and is frontend-only.
   - LeetCode Among Us and Placemento are on TypeScript and Express 5 (Among Us also dropped MongoDB).
   - Lingua Connect's video calls are removed.
   - Instagram Autopilot now publishes animated SVG Reels.
   - The SageMaker sample drops the outdated "0 bandit issues" claim and adds region Shapley explanations and the upload quarantine Lambda.
   - Claude Cost Optimizer drops its unsourced savings range and adds the claude-rate CLI.
   - Version-in-description mentions moved to the status chip.
- **Every cover is now an animated scene.** The remaining screenshot covers became scenes built from each repo's own code and real UI:
   - Ledger Sync (`LedgerScene`): a messy statement is parsed into the ledger, the SHA256 check drops a duplicate row, and the cash flow Sankey refreshes.
   - Kalchar (`GalleryScene`): the work filter steps through Madhubani, Pichwai, Lippan and Gond plates.
   - GitScope (`ExtensionScene`): the extension injects its insights panel into a GitHub profile sidebar.
   - LeetCode Rating Predictor (`PredictorScene`): weekly and biweekly ranks run through the Dense network into the rating change.
   - Instagram Likes Leaderboard (`LeaderboardScene`): a console scan walks the posts and re-ranks the likers.
   - Personal Portfolio (`PortfolioScene`): validated data flows into the page, sections lazy-load, and the Ctrl+K palette opens.
   - Code Arena (`ArenaScene`): the code is submitted to Judge0, tests pass, and the live board reorders.
   - LeetCode Among Us (`AmongUsScene`): batched GraphQL fetches fill the table, then it re-sorts on the Contests tab.
   - Noobathon (`StudyHubScene`): Study HUB's courses, year and subject drill down to notes, tutorials and papers.
   - Sagas (`LibraryScene`): a chapter goes from draft to final, lands on its shelf, and enters RSS.
   - Claude Cost Optimizer (`CostScene`): CLAUDE.md trimming, MCP pruning, cost mode and Haiku routing each shrink the per-turn bill.
- The image cover path is gone: the `image` cover kind, the framed screenshot panel and its CSS, and `src/assets/projects/`. README, CONTRIBUTING and the "How it's built" note now describe scenes only.

### Removed

- Financial Dashboard (project 19) and its screenshot: it was the prototype that became Ledger Sync, and the repository is now archived. The README's More Projects table lists Ledger Sync in its place.
- Contact Manager (48) and Authentication System (26), with `AuthScene`: 2022 MERN apps superseded by Orbit (personal CRM) and mern-template (JWT auth, OTP, rate limiting). Both repositories are archived; Contact Manager's Pages site keeps serving.

## [4.17.2] - 2026-10-14

### Removed

- AI Code Translator (project 24) and its cover image: the repository was a near-verbatim fork of mckaywrigley/ai-code-translator (94 to 100% identical files), not original work, and is being deleted.

## [4.17.1] - 2026-10-14

### Changed

- Current AWS title is now "ProServe (Cloud Consultant) - DevOps/MLOps" everywhere it is stated: experience entry, hero role label, Quick Facts, intro splash, personal title, the 2024-08 promotion news item, page title and meta/Open Graph/Twitter tags, JSON-LD jobTitle and the web manifest. Engagement roles are unchanged.

### Fixed

- The Credly sync workflow now runs prettier on `data/achievements.json` after writing it; its 2026-10-13 commit left the file unformatted, so `format:check` failed CI on main. Reformatted the file.

## [4.17.0] - 2026-10-10

### Added

- **Experience scenes.** Every role card plays its own animated scene of what that role did: the Cloud Consultant card shows the consulting loop (customer need, design, code, plan gate, ship, handover, sign-off), the AWS internship shows training, certification, a proof of concept and an ECS migration through a Terraform plan gate, and the Ikarus-3D card shows lint, test and quality gates, image build, registry, ECS deploy and server provisioning. Inside the details modal each engagement gets a banner scene: a Terraform landing zone with network onboarding, security controls across accounts, Terraform modernization to plan and apply, and the SageMaker train, gate, deploy and drift loop. Scenes mount near the viewport and freeze in Reduced. Optional `scene` keys on roles and engagements in `experience.json` are checked against the scene registry.
- **Stats highlights.** A Highlights group leads the section, each tile checked by the validator against the data behind it.
- **GitHub and LeetCode cards.** The GitHub card shows last-year contributions, pull requests, longest streak and a top-languages bar, computed the way the profile README card computes them. The LeetCode card adds a rating curve over every attended contest that draws in on view, with a peak marker, and a solved-by-difficulty bar.
- **Contribution heatmap inside the GitHub card**: a custom 53-week grid with month and day labels, a legend, the current streak, a hover or tap tooltip, and a diagonal reveal (static in Reduced). Cell shades come from quartiles of active days, so one bulk day no longer pales the rest of the year. On phones it scrolls inside the card, starting at the newest week.
- **Cloud Networking service** with a Transit Gateway hub-and-spoke inspection scene.
- **News filters.** Type chips (All plus each type, with counts) above the list; filtering animates the rows.

### Changed

- **Services: 7 cards become 6**, each with concrete bullets: Landing Zones & Cloud Governance, Infrastructure as Code & CI/CD, Cloud Networking, MLOps & GenAI on AWS, AI Agents & Developer Tooling, Full-Stack Product Builds. The MCP and AI-DLC scenes merge into one agent, tool, hook, commit scene; Competitive Programming and the separate Cloud Consulting card are gone.
- **News is a compact commit log**: one 38 px line per item on desktop with a type icon, a blue shade per type and the hash at the end; phones wrap the full text instead of clipping it. The collapsed view shows the 6 newest for the active filter.
- **Education logos are sharp SVGs**: redrawn NIT Warangal and DAVV crests, the Happy Days School vector logo from the school's own planner, and a vector trace of the Kids Garden School (Shivpuri) emblem, shown at 30 px in a 40 px near-white tile.
- **LeetCode rating rounds the way LeetCode displays it**: 2165.70 shows as 2166 (was floored to 2165), across the card, the history and the About copy; the resume moved to 2166 in the same change.
- **Coding profiles layout**: on desktop the GitHub card spans the full width, with LeetCode beside the stacked GeeksforGeeks and HackerRank cards.
- **react-github-calendar and the tilted BrowserMockup are removed**; the heatmap is a local component on the same public contributions API.
- **The weekly live-data sync** also refreshes the GitHub stats, the LeetCode rating history and the difficulty split. GitHub numbers only rewrite the data on a real move (contributions or PRs over 5%, a new longest streak, or a language shift), so most weeks still open no PR.

### Fixed

- **"Show less" in News keeps you where you were.** Collapsing the list (or changing filter while expanded) keeps the button where it was on screen instead of leaving the visitor near the bottom of the page.
- **Service scene labels are readable on phones** (9 px or more, was about 6 px); accent colours are all in the blue family; the 6 cards fill an even grid.
- **The contribution total shows thousands separators**, the cells are no longer skewed by a 3D tilt, and the count is no longer clipped on phones.
- **Counters render values with thousands separators and a prefix or suffix correctly**; "1,800+" used to show as a big "1" with a small ",800+".
- **The Kids Garden School logo** came from a different school's site (Siwan, Bihar).

## [4.16.0] - 2026-10-10

### Changed

- **Desktop nav: four links and a More menu.** About, Experience, Skills and Projects stay as direct links; Education, Awards, Services, Stats and News sit under "More", each with a one-line description. The menu opens on click or mouse hover, closes on Escape, an outside press, a pick or focus leaving, and the active pill moves onto "More" while one of its sections is in view. The phone menu still lists every section.
- **News moved down the page**, after Stats and before Contact. The hero's LATEST line already shows the newest item at the top.
- **Skills are moving rails**, like the learning-badge rail: one slow marquee per category, alternating direction row to row, paused on hover, at a constant 40 px/s whatever the row length (the loop length is measured, not guessed). Short categories repeat inside each copy so the seam never shows. Screen readers get each list once; Reduced mode keeps the wrapped, static chips.
- **Skills regrouped.** Every AWS service now sits in one AWS group (two rails) instead of five bundled "AWS (...)" strings spread over two categories. New groups: DevOps & IaC and AI Developer Tools. `cloud_devops` is now `devops`; `aws` and `ai_tools` are new keys.

### Added

- **58 skills backed by projects, experience, the resume and upstream contributions:** Control Tower, IAM Identity Center, IAM, Config, KMS, Transit Gateway, VPC IPAM, API Gateway, ECR, EBS, Route 53, Direct Connect, Site-to-Site VPN, RCPs, Tag Policies, DynamoDB; HCP Terraform, Atlantis, tftest, PyTest, Packer, Policy-as-Code, Checkov, DevSecOps, Canary Deployments, Cloud Migration; Prompt Engineering, Apache Airflow, Prefect, Keras, Matplotlib, SHAP / Fairlearn, Ollama; Anthropic SDK, OpenAI API; WebSockets, JWT, OAuth, Multer, SQLAlchemy, Drizzle ORM, Mongoose, Neon; shadcn/ui, React Router, Preact, Vue, Chart.js, Axios, Lucide; Cloudflare Workers, Cloudflare R2, Render, GitHub Pages, pnpm, esbuild; System Design. 96 skills become 150 primary plus 20 secondary.
- **Forward Deployed Engineering** in Areas of Interest.

## [4.15.1] - 2026-10-10

### Changed

- **The nav bar stays fixed at the top.** It no longer slides away while scrolling down. That hide-on-scroll left the bar hidden after Back to top (scrolls started through section navigation were skipped by the hide logic), and an always-visible bar keeps the section links one tap away. The bar still fades in on load and turns solid past 50 px. The hide state, its keyboard-focus and Reduced-mode exceptions, and the Lenis `source: "nav"` tag it relied on are removed.

### Added

- **Three upstream PRs in Open Source.** terraform-aws-modules/terraform-aws-atlantis #446 (merged 2026-10-08) and hashicorp/terraform-provider-aws #50225 and #50226 (open). The weekly live-data sync only refreshes PRs already listed, so new ones have to be added by hand.

## [4.15.0] - 2026-10-10

### Changed

- **AWS experience rewritten** around the type of work built, with team results marked as such.
   - **Enterprise customer:** DevOps and IaC lead on a Terraform landing zone. New case-study brief.
   - **Global financial services customer:** Terraform for AWS services and a security enablement design, with team work marked.
   - **Financial market infrastructure customer:** end date corrected to Nov 2025.
- **Impact numbers.** `personal.impact` fields renamed; validator, types, Stats and the machine view follow the rename.

### Documentation

- Changelog caught up for 4.11.0 to 4.14.0 (PRs #230 to #246, which merged without entries).

## [4.14.0] - 2026-10-10

### Added

- **Every project cover rebuilt (#246).** All 32 animated scene covers were redrawn after reading each repo, so each one shows that project's real mechanism in its own nouns: Organizations policies attaching to OUs, the real CodeDeploy canary between two target groups, the GitHub Actions job graph from `main.yml`, PR rows moving from in review to merged, the real Pac-Man maze and Minesweeper board, the LSTM window over Close prices. Three depth layers, curved hairline connectors, 4 to 6 s loops with at most 12 animated nodes. Scenes are sized for 343 to 370 px cards and the scene bottom fade starts at 72% instead of 55%. `DocsScene` split into `covers/docs/`, a shared drawing kit in `covers/kit/`, and the three card actions get their own variants (`card-github`, `card-leetcode`, `card-oss`).
- **Shareable project links (#245).** Opening a project writes `?project=<slug>` to the address bar; a link like `?project=sagemaker-image-classification-mlops#projects` opens that project's details, and the details header has a Copy link button.
- **Visitor time gap (#245).** The footer status bar shows the visitor's own time and the gap to his ("4h 30m ahead of you"), hidden when both clocks agree; daylight saving comes from Intl.
- **RSS feed (#245).** `rss.xml` (40 newest news items, stable guids from the News hash) is generated at build and linked from the footer, the page head and Ctrl+K.
- **Slide to contact (#245).** On phones the footer end note is a slide-to-email track; it stays a real `mailto:` link. Desktop keeps press-and-hold copy.
- **Bust glint (#245).** On hover or tap the About bust catches a glint across the sunglasses and throws three spark ticks.

### Fixed

- Annotation pins pop from scale 0.4 instead of 0, the compare slider ignores a second finger mid-drag, and the Ctrl+K backdrop fades in with the panel (#246, from a motion review).
- Kinfolk cover rows no longer read as stripes; twelve new Sonar findings in the cover scenes cleared (#246).

## [4.13.0] - 2026-10-10

### Added

- **Case-study briefs (#244).** Featured projects and experience engagements open with Problem, What I built, Key decisions, Outcome and Inspect (links moved to the top). New optional `case_study` field, validated, drafted only from each entry's own text and the repos' READMEs.
- **Project demos (#244).** Lazy per-project demos in the details: an animated SageMaker pipeline (49), a terraform terminal using the governance repo's real commands (52), and a blue/green before/after slider (13).
- **Evidence badges (#244).** Published by AWS, Live, or Open source on cards and in details, derived from existing fields.
- **CV web view (#244).** Read CV opens the CV as HTML: the deploy step parses the latex-resume `.tex` at the same release tag as the PDF into `cv.json`; Web and PDF tabs and Download PDF. The phone number is left out of the web view.
- **How it's built notes (#244).** A nav toggle (and `notes --on` in Ctrl+K) pins numbered notes on the live page; each claim is checkable in the repo.
- **Jargon tooltips (#244).** 17 cloud terms get a tap or hover definition in About and project descriptions.
- **Machine view (#244).** `llms.txt`, `index.md` (the whole site as Markdown) and a vCard are generated at build from `data/*.json`, with footer chips, Ctrl+K commands and a Save contact card button.
- **Swipe to close (#244).** Detail sheets on phones get a grab handle and drag-down dismiss with the backdrop fading along.

### Changed

- Headline "I build _secure_ AWS platforms that scale." and a smaller hero heading (60 px desktop, 32 px phone) (#244).
- Data re-measured against live sources: 1800+ problems solved (LeetCode 1324 + GfG 521), GfG 500+, 5 active AWS certifications in meta and Stats (the expired Terraform Associate sorts last and is not counted), correct LeetCode handle in JSON-LD, 86 Terraform files, deploy-guide 38 guides and 13 platforms, skillcheck 3 runtimes, Rating Predictor 121K records, Ledger Sync v2.28.0. X profile removed, Music-Web-App dropped (archived) (#244).
- Analytics inject after `load` and idle; a `<noscript>` summary links the machine-readable copies (#244).

### Fixed

- 50 decorative react-icons marked `aria-hidden`, the hold-to-copy name matches its visible text, GfG green raised to 6:1 contrast, contact inputs at 16 px so iOS does not zoom, hover looks gated to fine pointers so taps do not stick, press feedback on buttons (#244).
- Release-tag validation in `prepare-resume.js` and an exact hostname check for the booking link (CodeQL and Sonar findings) (#244).

## [4.12.0] - 2026-10-09

### Added

- **Weekly live data sync (#235).** `scripts/sync-live-data.js` refreshes PR states, stars, accepted discussion answers and LeetCode stats every Monday and opens one review PR; `data/*.json` (except `contact.json`) is published at `/portfolio-react/data/<name>.json`.
- **News section (#237, #241).** A dated, newest-first feed with impact tiers, validated in `validate-data.js` and extended by the weekly sync; education milestones added (59 items, 2016 to 2026).
- **Intro splash and signature (#238, #240).** The name is drawn in Yellowtail on every load and hands off to the hero; any input skips it; never on deep links or in Reduced. The hero and footer show the name in script.
- **Pointer-aware avatar and card light (#238).** The avatar leans toward the pointer and cards get a pointer-following border light (fine pointers only).
- **Cartoon bust and mascot (#242).** The About disc shows a cartoon bust made from his photos; an 8-frame mascot hops between section headings, waves on tap and dozes when idle.
- **Command palette (#243).** Ctrl/Cmd+K opens a shell-styled palette (cmdk, lazy chunk) for sections, email, CV, booking, motion and projects.
- **News as a commit graph, rolling stats digits, scroll-driven cover reveal, live Web Vitals footer (#243).**

### Changed

- **Type and copy (#243).** Bricolage and Inter optical-size builds, Geist Mono labels, Instrument Serif accent words, larger section titles, tighter copy with facts from `data/*.json`, verb-plus-object CTAs.
- Accepted community answer on community/community#209074 added (#234).

### Fixed

- Redundant `role="presentation"` on the intro SVG removed (#239).

### Security

- sharp 0.35.5 for the librsvg CVE-2026-96889 advisory (#236).

## [4.11.1] - 2026-10-06

### Changed

- Monthly dependency update, including @eslint-react/eslint-plugin 5.24.4 and pnpm 11.28.4 (#233).

## [4.11.0] - 2026-09-25

### Added

- **Second AWS sample (#230).** AWS Organizations Governance on Control Tower (id 52) as a featured project and a 2026 publication, every number counted from the sample's Terraform, with a new `GovernanceScene` cover.
- **Four card actions (#232).** GitHub Stats Card, LeetCode Card, OSS Contributions Card and readme-kit join community projects with Marketplace links; Credly Badge README Action notes its SVG card mode.

### Fixed

- SageMaker sample drift: file and module counts recounted from the live tree, Fairlearn and PSI drift jobs replace the retired services (#230); its publication is dated 2026 (#231).

## [4.10.0] - 2026-09-18

### Added

- **Maker, a personal brand mark.** A wave-crested character replaces the "SG" text tile in the hero, the nav scroll-to-top button and the footer brand button. One drawing in `src/assets/brand/maker.json` feeds both the React component and the icon generator, so the mark and the browser icons can never drift apart. The hero copy blinks slowly and winks on hover; every other placement is static. The artwork is decorative and the surrounding link or button keeps its own accessible name.
- **Generated browser and app icons.** `pnpm brand:icons` renders the SVG favicon, the 16 and 32 px PNGs, the Apple touch icon, both Android icons and a multi-size ICO from the same drawing. Small favicons drop the inner crest so they stay legible, and app icons get a dark backing with safe padding.
- **Maker on the About avatar.** The illustrated avatar now wears the mark instead of the old monogram.

### Changed

- Motion in the mark is gated three ways: it only runs while the hero is on screen, it stops when the browser tab is hidden, and Reduced mode freezes it. Two tests cover that gating and the accessible naming.

## [4.9.0] - 2026-09-06

### Added

- **Floating glyphs across the whole page.** The hero-only stack field became a site-wide fixed layer: twelve brand-coloured 44 px skill tiles in the outer flanks (outside the 1280 px content column) that drift on their own loops, ride the scroll at per-tile depth with a wrap so they keep cycling through the viewport, fade out over the last 5% of the page so the footer stays clear, and follow the pointer on hover-capable desktops. Phones and tablets keep the six-tile hero lanes (32 px, brand colours), which slide toward their edge as you scroll. Static in Reduced. `hero_stack` grew to 14 names.
- **Projects reflow on filter change.** Surviving cards glide to their new slot on a spring, leaving cards pin in place and fade, newcomers rise in with a capped stagger. The card now forwards its ref, which also fixes a pre-existing silent bug where exits were never pinned.
- **Skills come alive.** Each category arrives as it scrolls in: the dashed rule and a category glyph first, then the chips in a left-to-right wave; six category glyphs breathe slowly; chips lift on a spring with a ghost hairline on hover and focus, flat at rest on touch.
- **Learning badges as a marquee rail.** The 15 Credly learning badges scroll in a slow duplicated track (48 s desktop, 60 s phone) with soft edge fades, pausing on hover and on keyboard focus, and sliding a focused badge into the clear area. Reduced shows the static wrapped grid.
- **Footer status bar.** The last row is now a live status line: a ticking local clock for the timezone in `personal.json`, the availability line, the stack chips, and a build stamp (version and build date injected by Vite).
- **About, Contact and Footer micro-interactions.** Highlight and contact cards lift with a springing icon and brightening hairline on hover and focus; Quick Facts chips cascade in; contact inputs draw an accent underline on focus and the submit arrow nudges; the footer brand tile spins once per hover or focus and SITE and SOCIAL links use a sliding underline.

### Fixed

- **Timeline cards no longer collapse.** The spine rail occupies a zero-width first grid column that spans all rows but the last, so the final card of every timeline auto-placed into that free cell and shrank to a sliver; cards are now pinned to the content column.
- **Phone motion control** stays hidden until the first 120 px of scroll so it no longer covers the hero CTAs at the fold.

## [4.8.0] - 2026-09-05

### Added

- **Floating stack field in the hero.** Twelve ranked skills from a new `hero_stack` key in `skills.json` (validated: 10 to 14 names, each in a primary category, no duplicates) render as flat glyph tiles in the hero flanks: ten 40 px tiles from 1280 px up, six 28 px corner tiles below that, never over the copy at any width. Each tile drifts on its own 9 to 14 s per-segment-eased loop; on hover-capable desktops one pointer listener drives two springs for a depth parallax of 4 to 10 px with no React state. Lazy chunk, aria-hidden, static at rest in Reduced.
- **Scroll-drawn timeline spine** (`TimelineSpine`) for Experience, Positions and Education: one continuous rail fills with scroll, nodes pop as their card arrives, cards enter from the track side only. Reduced pins the rail full.
- **Sliding active pill in the desktop nav** (`layoutId`), a hide-on-scroll-down / show-on-scroll-up bar past 120 px (never while the mobile menu is open, in Reduced, or during a nav-initiated scroll), and a hamburger to X morph.
- **Sliding filter pill** on the Projects filter bar, chips sharing one geometry.

### Changed

- **Hero entrance choreography**: logo, badge, a clipped two-line headline reveal, intro, LATEST row, CTAs and socials arrive in beats and land within 1.2 s; CTAs hand hover to the stylesheet and Motion only handles the press; social tiles gain focus parity.
- **Section reveals share one rhythm**: opacity plus a 24 px rise firing 60 px before the fold; no whole-section scale, skew, perspective or blur anywhere in the shared variants; section headers pop the badge before the title slides out of a clip. `slideInLeft` and `slideInRight` are gone (unused).
- **Hover language without glows**: service, trophy and Back to top hovers drop animated box-shadow halos for a transform lift plus border colour; cert badges lose the drop-shadow and brightness filter and scale on a spring; the toast loses its tinted glow; every hover has a focus-visible twin; GlassCard's tilt runs on motion values (max 4 deg, hover-capable pointers only).
- **Projects** mount cover scenes only within 300 px of the viewport (about five loops instead of 29 under All) and scene covers zoom on hover like screenshots.
- **Stats** counters count through Motion `animate()` with zero per-frame React renders; the GitHub calendar mockup stands up as it scrolls in and drops its cyan glow.
- **Ambient backdrop** drops its blur filters and permanent `will-change`; wider gradient stops keep the soft falloff, and a third very slow glow adds depth.
- **Motion control on phones** stays hidden (and out of the tab order) until the page has scrolled 120 px, so it no longer sits on the hero CTAs at the fold; desktop shows it from the start.

### Removed

- `react-intersection-observer` (replaced by Motion's `useInView`).

## [4.7.1] - 2026-09-05

### Fixed

- **Full mode glides on machines with the OS reduced-motion setting on.** Lenis ships `respectReducedMotion: true` by default, and when `prefers-reduced-motion: reduce` matches it turns every programmatic scroll (nav links, footer links, Back to top) into an instant jump. The option is now `false`: Full means full motion, and the in-app Reduced mode, which unmounts Lenis, is the only gate.

## [4.7.0] - 2026-09-05

### Changed

- **Motion control has two modes, Full and Reduced.** System mode (follow the OS `prefers-reduced-motion` setting) is retired: Full stays the default and the OS preference is never consulted, so motion is visible unless a visitor explicitly picks Reduced. A stored `system` value from earlier versions reads as Full. The now-unused `reducedMotion` media query is removed from the theme constants.

## [4.6.3] - 2026-09-05

### Fixed

- **Wheel and touch scrolling in Reduced mode.** `body` carried `overflow-x: hidden` and `overscroll-behavior-y: none` while `html` has `overflow-x: clip`. Because the root is not `overflow: visible`, the body values never propagated to the viewport: body became a scroll container that can never scroll, and with chaining forbidden every wheel and touch delta stopped there. Keyboard and programmatic scrolling bypass chaining, and Lenis drives the wheel itself, so the bug only surfaced once Reduced mode switched to native scrolling. `overscroll-behavior-y: none` now sits on `html` (which owns the viewport scroller) and body no longer declares overflow; horizontal clipping is unchanged because the root already clips.

## [4.6.2] - 2026-09-05

### Fixed

- **Reduced mode now freezes the artwork.** Motion's reduced-motion setting only makes transform loops instant; the opacity loops inside cover scenes and service animations kept running through the Web Animations API, so their dots blinked in place and Reduced looked like it did nothing. A `useFreezeAnimations` hook (in `ProjectCover` and `ServiceAnimation`) pauses every animation in the subtree at its rest frame while Reduced is active, sweeping again when a lazy scene mounts. The artwork stays visible and still; switching back to Full remounts the tree and the loops restart.

## [4.6.1] - 2026-09-05

### Fixed

- **Motion control** is mounted at App level (it sat inside the footer's staggered row, so its fixed position resolved against a transformed parent and it was invisible until the footer scrolled in). Opaque card surface with the token border, no backdrop-filter. **Reduced mode now really disables Lenis**: scrolling is native and in-page links jump. The preference applies live: toggling remounts the Motion tree under the provider, so open disclosures and an unsent contact draft reset on toggle. Back to top jumps instantly in Reduced mode.
- **Hero**: the lazy LATEST line has its own error boundary (a failed chunk omits the line instead of blanking the page) and a same-height placeholder, so the hero no longer shifts when the chunk arrives.
- **404 page**: the OS `prefers-reduced-motion` block is gone (the in-app control is the only motion gate) and the numeral floats again.
- **Certifications**: Credly's own level is used consistently (the three AWS Associate certs now read Intermediate, Terraform Associate stays Foundational), `level` is optional in the validator and the type, expiry months are computed in UTC so they no longer shift a month west of UTC, and each badge link's accessible name includes level and expiry state. The validator enforces the Credly hosts the tests check, so the weekly sync cannot commit data that CI rejects. `achievements.json` regenerated from the live API.
- **Experience**: responsibility lists show accent dot markers again (Tailwind preflight had stripped the bullets); the Responsibilities and View details controls are 44 px tap targets.
- **Contact**: focus moves to the "Message sent!" heading after a send and to the Name field after "Send another message"; the confirmation is announced through the status region. The typing-dots animation removal from 4.6.0 stands.
- **Desktop nav**: the Contact link is dropped from the link list because the Contact Me pill already covers it; the mobile menu keeps its Contact entry.
- **Quick Facts** read role and employer from `personal.json` (`role`, `employer`) instead of a component-side string split; footer SITE links derive from the section registry.

### Changed

- **`data/projects.json`**: 13 stale claims corrected against the real repositories. Blue Green: ECS on EC2 with dev/test/prod and :80/:8080 listeners; FARM repo: no Terraform; Bedrock MCP: Stability AI and Luma Ray 2 with the current text-model list; Claude Skills v5.2.0 without the retired ci-cd plugin; Claude Code Recipes 15 commands; Deploy Guide 37 guides / 12 platforms / 14 frameworks / 6 databases; Credly action without the theme claim; Authentication System token-gated home route; Brainstorm Verse Next.js 16 with server actions; Flappy Bird oscillating pipes; Snake stepped grid movement; Placemento React 19 with Recharts; AI Git Hooks dated March 2026.
- **Tests**: the data-integrity suite derives the project count from the JSON instead of a hardcoded 44.

## [4.6.0] - 2026-09-05

### Added

- **Project covers rebuilt for accuracy.** Every one of the 29 animated cover scenes was researched against the project's actual code (28 local checkouts, one GitHub README) and rebuilt or re-variant-ed so it depicts the project's real mechanism instead of a category placeholder. Four new families: `GateScene` (MCP Toolkit middleware chain; AI Git Hooks pre-commit/pre-push), `TaxScene` (ITR Agent: Form 16 / AIS / 26AS into a rule ladder and ITR-form pick), `PluginScene` (Claude Skills marketplace install), `GuideScene` (Deploy Guide decision tree). `MlopsScene` rebuilt in place (ensemble, clinical gate, manual approval, endpoint, drift alarm, retrain loop). Project-specific variants replace shared bodies in `WebAppScene` (placement, tutoring, directory, contacts, ideas, travel), `DocsScene` (lint, list, agent-recipes, claude-recipes), `AutomationScene` (instagram carousel pipeline, badge README sync), `McpScene` (memory store/search, bedrock fan-out), `InfraScene` (blue-green canary; new GitHub Actions -> ECR -> ECS pipeline for the FARM repo, which never used Terraform), `GameScene` (per-game mechanics, PacMan phone overflow fixed), plus retunes of `GraphScene`, `MlScene`, `AuthScene`. Large families split into sibling folders (`covers/webapp`, `covers/game`, `covers/gate`, `covers/automation`).
- **Service card animations and the About avatar rebuilt for accuracy.** The seven `*Anim.tsx` illustrations in `src/pages/services/animations/` now depict the actual deliverable behind each heading, researched from `experience.json`, `services.json`, `projects.json` and the resume: Cloud & DevOps shows a `.tf` module passing a tftest gate into an ALB blue-green cutover; AI/ML & MLOps shows a SageMaker pipeline with a quality gate, drift alarm and retrain arc; AI Agents & Tooling shows a `tools/call` round trip over stdio; AI-Driven Development shows `CLAUDE.md` plus a hook gating a diff; Cloud Consulting shows SCP and Security Hub controls landing on accounts; Full-Stack shows browser and phone clients through a FastAPI box into a Postgres table with a live socket push; Competitive Programming shows accepted submissions climbing a rating curve past the Knight threshold. Each stays within 8 animated nodes, 2 labels, `color` plus neutrals, transform and opacity only. `DevAvatar` drops the conic-gradient rainbow, blur halo and navy fills for a single blue-family orbit of eight real stack glyphs (AWS, Terraform, GitHub Actions, Docker, Python, Bash, TypeScript, Claude Code) around the monogram, honouring the in-app Reduced mode.
- Scene rules now live in a reusable skill (`project-cover-scenes`): fixed signature, tint-plus-neutrals palette, transform/opacity loops with <= 12 animated nodes per variant, <= 4 mono labels from the project's own vocabulary, no OS-motion gating, Sonar-clean dispatch. Verified: 44 cards render (15 screenshots, 29 scenes) with 259 running animations under the All filter, zero console errors, no overflow at desktop or 375 px.
- A central section registry now owns section IDs, labels, order, and surface classes for both rendering and navigation.
- Eight domain-specific data modules keep unrelated JSON out of the eager bundle. `HeroLatest` now loads separately from the initial hero; the production entry fell from 127.00 kB (41.21 kB gzip) to 57.66 kB (17.93 kB gzip).
- `scripts/validate-data.js` validates required fields, URLs, unique IDs, contribution states and merge dates, repository-star consistency, credential fields, EmailJS regex syntax, and exact project-cover parity. Every production build runs it first.
- A persisted motion selector offers Full, System, and Reduced modes. Full is the default and preserves the complete visual treatment; System follows the OS preference; Reduced disables Lenis smoothing, looping/decorative movement, and counter animation while keeping project and service artwork visible.
- Sixteen focused Vitest tests now cover the app shell, lazy section IDs and observation, shared breakpoint subscriptions, data invariants, URL/date helpers, project controls, education disclosures, timeline semantics, and motion overrides.

### Changed

- Each below-the-fold section now has its own Suspense placeholder and ErrorBoundary fallback, so a slow or failed chunk cannot block or replace the whole page.
- Navigation observes both initial placeholders and their lazy replacements through IntersectionObserver plus MutationObserver.
- Breakpoint consumers now use only the two provider-owned media-query subscriptions instead of creating two fallback subscriptions per component.
- Project cards and experience timelines use explicit Details buttons instead of button-like containers around headings and external links.
- Public hero/about copy moved into `personal.json`; contact icons now resolve from their authored data field; position-of-responsibility details are visible through native disclosures.
- The manifest, 404 page, theme metadata, social descriptions, and README now match the current minimal-dark application and 40+ project dataset.
- The social preview moved from a 1,146,794-byte PNG to a 97,675-byte JPEG.

### Fixed

- **Per-segment easing on every keyframe loop.** Motion drives `opacity` through the Web Animations API and `x`/`y`/`scale` through its JS frameloop; with a keyframe array plus `times` and a single `ease` string, WAAPI applied that easing across the whole iteration while the JS track eased per segment, so travelling dots faded at the wrong beats and hold segments shrank. 151 transitions across 25 cover and service animation files now pass an easing array of length keyframes minus one (a local `perSegment`/`loop` helper per file). Measured live with `document.getAnimations()`: whole-iteration easing on multi-keyframe animations went from 152 of 259 in the Projects grid and 18 of 51 in Services to 0 of both.

- Removed five duplicate section IDs and repaired scroll-spy registration for sections that mount after the navigation effect.
- Fixed the Quick Facts role rendering `at AWS @ AWS`.
- External project links no longer have Enter intercepted by a parent pseudo-button.
- Added filter pressed state, education disclosure relationships, correct `aria-current` tokens, an in-trap mobile menu close control, stronger focus outlines, semantic Stats/Footer headings, and explicit new-tab announcements.
- Certification cards now display expiry state, including expired and soon-to-expire credentials.
- Credly synchronization now prioritizes authoritative badge-template metadata; a live run corrected the Terraform Associate credential level from `Associate` to Credly's `Foundational` classification.
- Contact delivery failures no longer mark the email field invalid; field bounds, toast dismissal, and persistent success confirmation now match actual state.
- Dynamic viewport and safe-area sizing prevent hero/modal clipping under mobile browser chrome.
- Stable once-only reveals, composed ambient beam transforms, non-overlapping fixed controls, and corrected mobile avatar sizing remove visual replay and layout defects.

### Security

- Removed unused duplicate email, phone, and LinkedIn PII from `personal.json`; canonical public contact data remains in `contact.json`.
- Analytics honors `VITE_ANALYTICS_ENABLED=false`, and the unconditional no-script tracking pixel is gone.
- Production artifacts no longer publish hidden source maps.
- Resume and Credly requests now have timeouts; resume preparation verifies the PDF header and rendered page count; Credly retries only retryable failures and prioritizes authoritative level/category metadata.
- pnpm now enforces strict peer dependencies without shameful hoisting.

### CI

- CI now enforces formatting, linting for application and Node scripts, strict types, data validation, all tests, a non-suppressed high-severity dependency audit, and a production build.
- Pull requests no longer depend on the external resume release; only deployment builds fetch and render the CV.
- Pages write and OIDC permissions now exist only on the deploy job. Credly syncs are serialized and validate generated data before committing.

### Dependencies

- Upgraded the project compiler from TypeScript 6.0.3 to TypeScript 7.0.2. The official `@typescript/typescript6` 6.0.2 compatibility package remains aliased as `typescript` for typescript-eslint's programmatic API, while the `typescript-7` alias owns the `tsc` binary.
- Upgraded ESLint 9.39.5 -> 10.10.0 without peer suppressions. Replaced incompatible `eslint-plugin-react` and `eslint-plugin-jsx-a11y` with pinned `@eslint-react/eslint-plugin` 5.18.7 and `eslint-plugin-jsx-a11y-x` 0.2.0; the stricter React rules also drove fetch cleanup, render purity, ref naming, and React 19 context API fixes.
- Upgraded Vitest 4.1.11 -> 5.0.0; all 16 tests pass unchanged.
- Updated `lucide-react` 1.39.0 -> 1.40.0, `motion` 13.1.1 -> 13.2.0, and `@types/react-dom` 19.2.5 -> 19.2.7.
- Standardized local and CI package management on pnpm 11.10.0. The previously merged lockfile/Renovate protections (#210, #214) remain for unsafe override-selector rewrites; their ESLint and compiler holds are superseded by the migrations above.

### Removed

- Removed the artificial preloader, global single-character navigation shortcuts, false system-status/visitor widget, stale generated schema fields, and the obsolete OG PNG.

## [4.5.0] - 2026-09-04

### Fixed

- **Every Tailwind padding/margin utility on the site was silently dead.** `index.css` carried an unlayered `*, *::before, *::after { margin: 0; padding: 0 }` reset. Unlayered CSS beats every cascade layer, and Tailwind v4 emits utilities inside `@layer utilities`, so `pt-28`, `pb-36`, `px-6`, `mt-2` etc. computed to 0px everywhere; the site only looked right because nearly all spacing is inline `style`. The reset now lives in `@layer base` (mirroring Tailwind preflight). Audit of live usage found three call sites; net visible change is confined to the hero.
- **Hero on phones**: the section was `min-h-screen` + `items-center`, so once the content outgrew the viewport the vertical centering pushed the logo tile under the fixed nav and the social icons into the scroll indicator. Now `items-start md:items-center`, with padding lanes retuned (`pt-24 pb-28 md:pt-20 md:pb-24`) so the hero clears the nav by 32px on mobile, never overlaps the scroll cue, and still fits one desktop viewport.
- `PageSection` dropped its `py-24 px-6` class: the inline `padding` style always won, so the class was dead and, once utilities came alive, misleading.
- Public copy no longer contains double dashes: the `title` field in `personal.json` rewritten with a comma.

### Changed

- **Hero says what he does, not just who he is.** The cycling role labels ("MLOps Engineer", "Full-Stack Developer", "Competitive Programmer"...) are replaced by a two-sentence intro from `personal.json` (`intro`) and one mono-labelled **LATEST** line, derived from data: the most recently merged upstream PR and the newest shipped project. Fills the space the stats row vacated with specifics instead of numbers; nothing here duplicates a section below.
- `merged_at` added to the 10 merged PR entries in `projects.json` (live-verified dates) so LATEST can be computed instead of typed. `roles` removed from `personal.json` and `getRoles()` from the loader -- the cycling line was their only consumer.

## [4.4.0] - 2026-09-04

### Removed

- **Hero no longer carries any numbers.** The counter row (`HeroStats`) and its open-source-PR line are gone; the Stats section is now the site's single numeric summary. Matches the reference portfolios, which carry no figures above the fold, and stops the hero leading with competitive-programming metrics instead of the consulting work.
- **Orphan-code sweep (knip-verified, every deletion cross-checked by grep):** 10 transitively-dead files (`ActivityFeed`, `NodeDiagram`, `ShapeRenderer`, `TerminalCard`, `useRevealInView`, `CodingPlatformCard`, `CodingPlatformsSection`, `TimelineExpandedContent`, `experienceHelpers`, `random`), 13 unused Motion variants incl. the `motionSafe` / `REDUCED_MOTION_VARIANT` helpers (which also contradicted the no-reduced-motion rule), unused theme tokens (`INDIGO`, `GLASS_BG`, `SPACE`, `TEXT_SIZE`, `LEADING`, `RADIUS`, `SPRING`, `GLASS_PANEL_STYLE`), 17 unreferenced CSS classes and 6 unreferenced keyframes (the glassmorphism-era `gradient-text`/`glow-*`/`tag-*`/`skill-tag`/`typewriter-cursor` set plus `grid-bg`), the five whole-file `*Data` type interfaces nothing imported, `getStatistics()` and the `statistics` block in `personal.json` (unrendered since the hero row went, and self-contradictory: 1600+ vs 1200+ problems). Six exports that were used only inside their own module lost the `export` keyword. `knip` now reports zero unused files, exports, types or dependencies.
- **Print stylesheet fix:** `@media print` hid `#github`, which this PR renamed to `#stats` -- updated so print mode still hides the section; dropped its references to the deleted classes.

### Changed

- **GitHub section is now "Stats"**: nav label, footer link and section id all renamed (`#github` -> `#stats`), section heading is "By the Numbers" with a `Stats` badge. The contribution calendar and coding profiles stay in place underneath.

### Added

- `StatsBand` -- twelve animated counters in three `.dashed-rule` groups. **Consulting impact** (leads): clients served, workloads migrated, security controls, talks & patterns. **Delivery & credentials**: projects shipped, certifications, AWS badges, podium finishes (1st/2nd/3rd places counted from Awards). **Open source**: PRs merged upstream (strict PR count, co-authored commit credit noted separately), stars reached (combined stars of the projects merged into, 234k+), projects contributed to (with the 10k+ star count), community answers (accepted vs marked helpful).
- `stars` field on every `open_source_contributions` entry (upstream star counts captured 2026-09-04) so reach is summed from data, not typed in. Live-verified all 25 PR statuses against the GitHub API in the same pass; `modelcontextprotocol/servers#4470` was recorded as open but has been closed -- corrected.
- New `impact` block in `data/personal.json` holds the four consulting figures that exist only as prose in the engagement descriptions (clients, workloads, AWS accounts, security controls); talks and patterns are counted from `internal_contributions` by `type`.
- Deduplicated: every figure now appears exactly once on the page. Competitive-programming numbers belong to the Coding Platform Profiles cards (per platform, with profile links, including HackerRank) and were dropped from `StatsBand`.
- Every other figure is derived at render time from `data/*.json` (array lengths and `coding_platform_stats`) rather than written into the component, so counts cannot drift from the underlying entries. Reuses the existing `AnimatedCounter`.

## [4.3.0] - 2026-09-02

### Security

- Cleared all 8 open Dependabot alerts (every flagged package is transitive; lockfile-level fixes):
   - **pdfjs-dist** 5.6.205 -> 6.2.108 (high -- arbitrary JavaScript execution upon opening a malicious PDF) by bumping `pdf-to-img` 6.2.0 -> 7.0.0, whose only breaking change (dropping Node 20) doesn't apply since the project requires Node >=24.
   - **undici** 7.28.0 -> 7.29.0 (5 alerts: cache-poisoning info disclosure, CRLF injection, cookie attribute injection, response desync) via the workspace override, now `>=7.29.0 <8` to stay on the 7.x line jsdom declares.
   - **nanoid** 3.3.16 -> 3.3.18 (high -- infinite loop with zero size) via scoped override `nanoid@<4` so postcss keeps the CJS-compatible 3.x line.
   - **postcss** 8.5.22 -> 8.5.26 (medium -- sourceMappingURL arbitrary .map read) via `>=8.5.23` override.
- Also patched **brace-expansion** 5.0.8 -> 5.0.9 (high -- DoS via unbounded intermediate arrays, GHSA-rgw5-rvv9-x895; surfaced by `pnpm audit`, no Dependabot alert yet) via `>=5.0.9` override. `pnpm audit` is now fully clean.

### Added

- Projects: kinfolk (family tree maker) and orbit (personal CRM) cards; aws-samples SageMaker MLOps publication surfaced (#197, #198)

### Fixed

- Stale project links and animated cover mappings (#198)

### Changed

- Repo brought to a clean prettier baseline (#199); OSS contribution data synced to live state -- terraform-aws-vpc credit, multer #1426 merged (#200, #201)

## [4.2.0] - 2026-07-18

### Changed

- **Display typography**: hero headline and section titles now use Bricolage Grotesque (variable, self-hosted via Fontsource, ~41 kB latin subset) at weight 800 with -0.03em tracking via a new `.display-heading` class and `--font-display` token. Body text stays Inter, mono stays JetBrains Mono.
- Hero headline hierarchy: name accented in light blue, second line ("Shipping cloud at scale.") dimmed to secondary -- two-tone replaces the flat all-white treatment.

## [4.1.0] - 2026-07-17

### Added

- **In-site CV viewer**: "View CV" button in the hero opens a themed modal showing the resume as crisp pre-rendered images -- zoom controls (75-150%), open-in-new-tab, download CTA, mobile slide-up sheet. Viewer chunk is ~3.4 kB (lazy); page images load only when opened.
- **Deploy-time resume pipeline** (`scripts/prepare-resume.js`, run by CI before build and via `pnpm fetch:resume` locally): fetches the latest `latex-resume` release PDF and renders each page to high-res WebP (3.5x scale, ~2083px wide) with a manifest -- the viewer always shows the latest released resume without committing any binary. Direct pdf.js rendering was tried first and rejected: the release asset cannot be fetched cross-origin (attachment disposition, no CORS), and live canvas rendering looked soft; pre-rendered images are sharper and drop ~1.4 MB of client-side PDF machinery.

### Changed

- All modals float with side gaps on phones (12px) instead of touching the screen edges; sheet corners fully rounded.

## [4.0.0] - 2026-07-14

### Changed

- **Full redesign to minimal dark theme** (reference: akobirjs.me): near-black canvas (#0b1012), one blue accent family (#2563eb CTAs, lighter blues for icons/links), flat 1px-bordered cards, white pill nav CTA, badge-pill + big centered headline per section, dashed category rules
- **Projects section rebuilt** as a responsive card grid (was alternating vertical timeline): 15 live-site screenshots (960x600 webp, captured from the deployed apps) + 8 themed animated SVG cover scenes (Infra, MCP, ML, Game, Docs, Automation, Auth, WebApp) for the 26 undeployed entries, mapped per project in `covers/coverRegistry.ts`
- **Project modal**: cover media on top, flat surface, check-mark feature bullets, solid-blue/soft-white CTA buttons
- **Skills**: bordered chip boxes replaced by brand-icon + name rows (96 skills, official brand colors via react-icons); categories reordered DevOps-first; added GitOps, Linux, Feast, LLMOps, GraphQL, Astro, Unity, Vercel, Chrome Extensions from resume variants
- **About**: stat-counter grid (duplicate of hero stats) replaced by a quick-facts band (location, role, education, languages) driven by `personal.json`
- **Site-wide `AmbientBackground`**: drifting aurora glows, dot lattice, sweeping light beams -- transform/opacity only, no backdrop-filter
- Hero: logo tile + status badge + two-line headline; long counter suffixes render at half size

### Added

- Projects: Kalchar (kalchar.co.in), Sagas, skillcheck (npm), ITR MCP (npm) -- 41 total
- `getTitle` / `getLocation` / `getLanguages` data-loader getters
- Credly badge image fallback to the original URL when the CDN's resized variant fails

### Removed

- **Three.js and all WebGL**: `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`; SceneBackground, FloatingGeometry, ParticleField, AuroraBlobs, ShootingStars, InteractiveConstellation, ParallaxElements, SectionTransition, GlassBackground, ScrollRevealText, StatCounter (~800 kB less vendor JS)

### Fixed

- CharacterReveal wraps at word boundaries (About heading no longer breaks mid-name)
- Horizontal page overflow on phones from reveal transforms and the 3D browser mockup projection
- Experience cards stuck invisible after a breakpoint remount (per-card viewport triggers)
- Duplicate project id 4 (Contact Manager -> 48), stale open_source_prs stat ("9 merged + 7 open", live-verified), TriNIT hackathon date (October 2023 -> March 2024)

## [3.16.2] - 2026-07-09

### Changed

- lucide-icons/lucide #4512 (Vue Icon kebab-case icon-node prop) merged upstream 2026-07-09: added to projects.json contributions
- statistics.open_source_prs: "7 merged + 12 open" -> "8 merged + 12 open"

## [3.16.1] - 2026-07-09

### Changed

- awslabs/agent-plugins #212 (quote CLAUDE_PLUGIN_ROOT in hook commands) merged upstream 2026-07-08: status flipped to merged in projects.json
- statistics.open_source_prs: "6 merged + 1 open" -> "7 merged + 12 open" (all 12 open PRs live-verified 2026-07-09)

## [3.16.0] - 2026-06-28

### Changed

- **Build toolchain**: Vite 7 -> 8 (Rolldown bundler -- production build time ~6s -> ~0.8s), TypeScript 5.9 -> 6.0, `@vitejs/plugin-react` 5 -> 6. `manualChunks` migrated to function form; `baseUrl` dropped (paths now `./`-prefixed); ambient declarations added for `@fontsource-variable` side-effect imports
- **Runtime deps to latest**: React 19.2.7, motion 12.42, three 0.185, tailwindcss 4.3, lenis 1.3.25, `@react-three/fiber` 9.6, react-icons 5.6, lucide-react 0.x -> 1.21
- **Dev tooling**: vitest 4.1.9, prettier 3.9, typescript-eslint 8.62, jsdom 28 -> 29, and the `eslint-plugin-react-hooks` 7.1 `set-state-in-effect` rule (drove the contact-hook refactor)

### Removed

- Unused `@tsparticles/react` + `@tsparticles/slim` dependencies (never imported), the dead `particles` manualChunks entry, and the orphaned test mock

### Security

- Resolved 12 of 13 dependency advisories (4 high + moderates -> 0 high, 1 moderate): `undici` override raised to `>=7.28.0 <8` (newest version jsdom 29 supports). Remaining moderate is a dev-only transitive with no compatible patch
- ESLint held at 9: `eslint-plugin-react` does not yet support ESLint 10

## [3.15.0] - 2026-06-28

### Added

- **Accessibility**: skip-to-content link, `main` landmark, nav `aria-label`/`aria-current`/`aria-expanded`/`aria-controls`, contact-form inline error with `aria-invalid` + `role="alert"`, screen-reader announcement on send success
- **MobileMenu** is now a real dialog -- focus trap, Escape to close, body scroll-lock, focus return to the trigger (reuses `useFocusTrap`)
- **GitHub calendar**: explicit timeout fallback with a link to the live profile when the contribution data is slow
- `MAX_WIDTH_WIDE` / `MAX_WIDTH_FORM` layout tokens; `--ch-red` channel; `credlyThumb` render-time image-resize helper

### Changed

- **Performance (scroll)**: replaced the full-width `.section-darker` backdrop-blur bands with gradient overlays (the dominant fast-scroll repaint), animated AuroraBlobs via `transform` instead of `left/top`, paused the 3D frameloop during active scroll, gated the 3D scene to desktop, stopped transitioning the nav blur radius, reduced glass blur 12->10px
- **Performance (load)**: Credly badges now request `/size/220x220` thumbnails (~43KB->25KB each across 20 badges, sharper on retina)
- **Scroll feel**: Lenis tuned to lerp-based smoothing for responsive fast scrolling; all in-page scroll actions routed through Lenis; `overscroll-behavior` added
- **Design system**: routed raw hex/rgba/easing literals through `theme.ts` tokens and `--ch-*` channels across the component tree; wired `MAX_WIDTH*`/type tokens into sections; bumped `TEXT_MUTED` for WCAG AA contrast; removed the cursor-following conic-gradient card border for a calmer, cheaper hover
- **Motion**: `once: true` on entrance reveals (no replay on scroll-up), press feedback on key controls, `tabular-nums` on counters

### Fixed

- **AnimatedCounter**: cancel rAF on unmount, render decimal values correctly (e.g. CGPA), drop redundant one-shot ref
- **ParticleField**: regenerate positions when `count` changes to avoid buffer-length desync
- **InteractiveConstellation**: cancel rAF before restart so a `visibilitychange` cannot stack render loops
- **Contact form**: preserve sender name for the success screen, surface non-200 send responses instead of failing silently
- `parseDate` guards unknown months/years; stable React keys for repeated list strings

### Removed

- Dead `BLUE` color token

## [3.14.0] - 2026-05-03

### Changed

- **Experience**: AWS engagement labels updated
- **Experience**: AWS projects reordered newest-first
- **Current engagement**: expanded to cover governance and security controls (SCPs, tag compliance, Config rules, Security Hub) and multi-account networking; skills list grew from 9 to 16 items

### Updated

- **Ledger Sync**: refreshed to v2.9.0 -- AI chatbot with 15 read-only tool calls (App mode + BYOK), Demo Mode at `/demo`, FIRE calculator (Lean/Barista/Standard/Fat), India FY tax estimator, Financial Health Score
- **Instagram Autopilot**: rewritten for Nova Canvas + Nova Reel + Composio v3 + Cloudinary pipeline (dropped Pillow templating)
- **GitScope**: 9-stat grid, coding personality, leaderboard across follows, OAuth traffic dashboard
- **InstagramLikesLeaderboard**: 3 analysis modes (Likes Leaderboard, Stats Dashboard, Follower Analysis)
- **LeetCode Rating Predictor**: corrected training dataset size (244K -> 121K contest records)
- **Financial Dashboard**: reframed as v0.5.0 prototype that evolved into Ledger Sync
- **SelfHub**: reframed as cross-AI personal memory hub, not MongoDB-specific
- **Claude Skills**: updated to v4.2.0 counts (25 plugins, 29 agents, 9 hooks, ~28 commands)
- **Tour Vibes, Contact Manager, Brainstorm Verse, Authentication System, MCA NITW, LeetCode Among Us, Placemento**: tech stacks and feature lists refreshed from current READMEs

### Added

- **Bedrock Multi-Model MCP** (community_projects) -- MCP server for AWS Bedrock covering Llama 4, Nova, Claude, Mistral, Cohere, DeepSeek, SD 3.5, and Nova Reel

## [3.13.0] - 2026-04-17

### Added

- Full design-token system in `theme.ts`: `SPACE` (4px grid), `TEXT_SIZE` (7-step typographic scale), `LEADING` (4 line-heights), `RADIUS` (5 sizes), `DURATION` (4 tiers)
- `INDIGO`, `ORANGE`, `RED`, `MEDAL_GOLD`, `MEDAL_SILVER`, `MEDAL_BRONZE` semantic color tokens
- Fixed `4/3` aspect ratio on CodingProfiles cards -- prevents card shape-shifting across viewports

### Changed

- Typography: 14 distinct font sizes collapsed to 7-step scale (13 -> 12, 15 -> 14, 17 -> 16, 18 -> 20, 22 -> 24, 52/56 -> 48)
- Spacing: padding/gap/margin values snap to 4px grid (`SPACE` scale) across 54 files
- Line heights: 6 values reduced to 4 semantic ones (1 / 1.2 / 1.5 / 1.7)
- Border radii: 11 values collapsed to 6 (sm / md / lg / xl / pill + 4px skeleton)
- Animation durations: 11 values collapsed to 4 tiers (quick 0.25 / default 0.4 / slow 0.7 / 1s ambient)
- Medal colors (gold / silver / bronze) extracted to shared tokens, referenced in TrophyCard + achievementConstants
- OSS ContribCard color map now uses theme tokens (PURPLE / GREEN / ORANGE)
- Experience section sub-header size aligned with other section sub-headers (24 -> 20)

### Fixed

- PINK hex typo: `#ec4884` -> `#ec4899`

### Added

- `src/hooks/` directory for reusable React hooks (useMediaQuery, useReducedMotion, useRevealInView, useBreakpoint, useFocusTrap)
- `@hooks` path alias in tsconfig.json and vite.config.js
- `BreakpointProvider` + `useBreakpoint()` hook to eliminate `isMobile` prop drilling across 19 components
- `SectionLoader` extracted as standalone component
- `useFocusTrap` hook for WCAG-compliant modal focus containment (Tab/Shift-Tab loop + focus restoration)
- `splitDateRange` utility for safe date-range parsing
- Design tokens in `theme.ts`: `BREAKPOINTS`, `MEDIA_QUERIES`, `EASING`, `DURATION`, `SPRING`, `BLUE`
- `createFade(direction)` parameterized fade variant in animations.ts
- `REDUCED_MOTION_VARIANT` + `motionSafe()` helpers for prefers-reduced-motion support
- `CodingPlatformStat` interface for typed coding-platform data
- Retry with exponential backoff in `sync-credly.js` (3 attempts, handles 5xx/429)
- Credly API shape validation before writing data
- `.prettierrc.json` with explicit formatting config
- `role="status"` + `aria-live` on Toast for screen readers
- `aria-busy` + semantic loading state on GitHub calendar skeleton

### Changed

- `ExperienceModal` now traps focus and exposes `aria-labelledby` pointing to ModalHeader title
- `TerminalCard` state machine refactored from 4 useState + useRef to single useReducer
- `GitHub` calendar state machine replaced two-timer race with useReducer (loading/loaded/timed-out)
- `ContactForm` honeypot uses `display: none` + semantic label (replaces left: -9999px)
- `ContactForm` validates email format via `validation_pattern` regex before submit
- `BackToTop` hover uses Framer Motion `whileHover` instead of imperative style mutation
- `Preloader` progress is deterministic ease-out (removes crypto-random jitter)
- `ErrorBoundary` fallback UI uses portfolio dark theme palette
- `ParticleField` disposes geometry + material on unmount
- `index.tsx` root lookup uses explicit null guard instead of non-null assertion
- Vite `sourcemap: "hidden"` for production debugging without public exposure
- `ProfessionalExperience.skills` typed as optional (aggregated from child projects)
- `CodingPlatformStats` typed as `Record<string, CodingPlatformStat>` (was `Record<string, unknown>`)
- Workflow renamed `main.yml` → `ci-cd.yml` for clarity

### Fixed

- Unsafe `split(" - ")[0]/[1]` access in TimelineCardDesktop and EducationCard (silent failure if data malformed)
- `LEVEL_COLOR[level]` undefined-index error when cert level absent on CertBadge
- `useRef<ReturnType<typeof setTimeout>>()` missing-argument type error
- `useRevealInView` margin type mismatch with motion's MarginType
- TypeScript `as` cast failure in dataLoader from `skills: string[]` being required

## [3.11.0] - 2026-04-16

### Added

- Community discussions section in Open Source banner with accepted/helpful status split
- `DiscussionCard` component with status-driven color theming (cyan for accepted, purple for helpful)
- `CommunityDiscussion` type and `getCommunityDiscussions()` getter in dataLoader
- 21 community discussion entries in projects.json across 16 repos (3 accepted, 18 helpful)

### Changed

- Open Source banner total count now includes community discussions
- OpenSourceBanner split into 4 sub-sections: Merged, Under Review, Community Impact, Discussions

## [3.10.0] - 2026-04-08

### Added

- 4 new projects: Code Arena (collaborative), Instagram Autopilot, StockSage AI (removed), Credly Badge README Action
- le-git-graph #109 open source contribution (infinite scroll + performance improvements)
- TypeScript added to GitScope tools_tech (landing page rewrite)

### Changed

- Code Arena categorized as collaborative project (with Pranshu)
- Credly Badge README Action added to community projects

### Removed

- terraform-aws-step-functions #79 from open source contributions (closed Apr 1)

## [3.9.0] - 2026-03-13

### Added

- Animated service illustrations: 6 unique micro-animations per service card (Full-Stack request flow, DevOps deploy terminal, AI/ML neural network, AI Agents chat, architecture diagram, sort visualization)
- Floating certification badge showcase with hover glow and level-based accent colors
- Trophy wall grid for competitions: 2-column layout with medal colors and placement numbers
- Expandable education achievements with height animation (skills always visible)
- Animated timeline track: dot scales in + line grows on scroll
- Experience modal stagger: header, projects, contributions, achievements, skills cascade sequentially
- Chat-style send confirmation in contact form (typing dots -> checkmark)
- Themed 404 page with glassmorphism, gradient text, aurora blobs, SPA redirect
- Status pill badge in About section (green glass pill)
- Tech stack glass pills in hero (AWS, React, GenAI as individual badges)
- Proper stat labels: "Problems Solved", "LeetCode Rating", "Open Source PRs"

### Changed

- Services: 2-column grid with animated illustrations + horizontal card layout
- Services icon map: fixed stale keys to match current service titles
- Achievement section: floating cert badges + trophy grid replace old list rows
- Experience modal: refactored from 498 to 90 lines (4 sub-components)
- "Framer Motion" -> "Motion" in skills.json and projects.json

### Removed

- 13 dead code files (AboutBento, SkillBrowser, ServiceIconRing, CertificationsSection, etc.)
- `useReducedMotion` checks from new components (animations always render)

## [3.8.0] - 2026-03-13

### Added

- Experience modal with sticky header, project cards, internal contributions (color-coded by type), internal achievements (amber), and aggregated key skills
- Clickable timeline cards in Experience section (replaces "Show more" expand)
- `internal_achievements` field on experience data (program, ambassador and speaker entries)
- `CodingProfiles` component in GitHub section (GitHub, LeetCode, GFG, HackerRank cards in a row)
- Coding platform stats populated in achievements.json (LeetCode 1200+/2007 Knight, GFG 400+, HackerRank 6-Star)
- AWS Organizations, SCPs, GuardDuty, Security Hub added to cloud_devops skills
- "First Division with Distinction" achievement added to NIT Warangal education
- Resume PDF auto-generator script (`scripts/generate-resume.py`)

### Changed

- Experience data restructured: all 3 entries now use consistent `projects[]`, `internal_contributions[]`, `internal_achievements[]` format
- AWS full-time: 4 projects with real dates and updated bullet points
- Internship wording: "Led" -> "Migrated"/"Containerized", summary rewritten for Ikarus-3D
- Coding profiles moved from Achievements section to GitHub section
- Location updated to Hyderabad, Twitter link updated to x.com, GitHub capitalization fixed
- Roles trimmed from 10 to 6 (removed filler like "Problem Solver", "Tech Enthusiast")
- CGPA hidden from BCA, Class XII, Class X (only MCA 8.38 visible)
- LeetCode contests corrected to 100+ (LeetCode only), 140+ (combined across platforms)
- AuroraBlobs fixed: SVG ellipses replaced with CSS divs + blur (Motion can't animate SVG cx/cy)

### Removed

- Terminal, Activity Feed, Node Diagram, Stats Card from GitHub section (components kept in ui/ for future use)
- CodingPlatformsSection from Achievements page (moved to GitHub)
- Percentage display from education cards

## [3.7.0] - 2026-03-12

### Fixed

- SonarCloud security hotspots: replaced 8x `Math.random()` with `cryptoRandom()` using `crypto.getRandomValues()`
- SonarCloud code duplication: extracted `GLASS_PANEL_STYLE`, `CHROME_BAR_STYLE`, `PANEL_*` constants, `useRevealInView` hook
- Empty stub methods in test mocks: added no-op comments
- `export...from` pattern for IconStyleProps re-export

## [3.6.0] - 2026-03-12

### Added

- Aurora gradient background (`AuroraBlobs.tsx`) -- fluid morphing SVG blobs replacing static CSS orbs
- Shooting stars background (`ShootingStars.tsx`) -- animated light streaks across viewport
- Scroll-driven gradient text (`ScrollRevealText.tsx`) -- section subtitles fill with cyan-to-purple gradient on scroll
- Character reveal animation (`CharacterReveal.tsx`) -- spring physics char-by-char entrance on About greeting
- Bento grid layout for Services section with rotation entrance and hover glow
- `scrollMarginTop: 64` on all sections for correct nav scroll alignment

### Changed

- Replaced `GlassBackground` (CSS orbs) with `AuroraBlobs` (SVG gradient blobs) globally
- Services grid changed from uniform to asymmetric bento layout (cards 3 and 6 span full width)

## [3.5.0] - 2026-03-12

### Added

- 3D browser mockup component for GitHub section (`BrowserMockup.tsx`)
- Auto-typing terminal card component (`TerminalCard.tsx`)
- Staggered activity feed component (`ActivityFeed.tsx`)
- SVG workflow node diagram (`NodeDiagram.tsx`)
- GitHub section redesign with calendar in 3D mockup + 2x2 feature grid
- Wave cascade animations on secondary skills (consistent with primary skills)
- Stagger animations on open source contribution cards
- Scroll-triggered entrance animation on project cards

### Changed

- GitHub section components replay animations on scroll in/out (changed `once: false`)
- TerminalCard resets and replays when scrolled out and back in

### Fixed

- Secondary skills missing animation (now uses same `waveCascadeContainer`/`waveCascadeItem` as primary)
- Project cards showing immediately instead of animating on scroll (`animate` -> `whileInView`)
- Nav scroll alignment -- sections were partially hidden behind fixed 64px nav bar

## [3.4.0] - 2026-03-12

### Added

- `src/constants/theme.ts` -- centralized color, font, and layout constants (CYAN, PURPLE, TEXT_PRIMARY, MONO_FONT, MAX_WIDTH, etc.)
- `src/components/layout/PageSection.tsx` -- reusable page section wrapper replacing repeated boilerplate across all 9 pages
- `src/components/ui/TechTag.tsx` -- reusable skill/tech tag component with consistent monospace styling

### Changed

- All 9 page components refactored to use `<PageSection>` wrapper (removes ~105 lines of duplicated section setup)
- Replaced 38 hardcoded `"JetBrains Mono, ui-monospace, monospace"` strings with `MONO_FONT` constant
- Replaced hardcoded color values across 15+ components with theme constants
- `experienceHelpers.tsx` SkillTags now uses `TechTag` internally

## [3.3.0] - 2026-03-12

### Changed

- Split all 16 components exceeding 150 lines into focused sub-components (33 files became 99 files)
- Enforced max 150 lines per component file with UI separated from logic
- Added convention to CLAUDE.md: "Never create a component longer than 150 lines"

## [3.2.0] - 2026-03-12

### Added

- `globals` package for ESLint browser globals (replaces 18 manual entries)

### Changed

- Migrated from `framer-motion` to `motion` package (official rebrand), all 24 import paths updated to `"motion/react"`
- Replaced manual Lenis RAF loop (22 lines in App.tsx) with `<ReactLenis root />` from `lenis/react`
- Replaced unsafe `globalThis.__lenis` access in Experience page with `useLenis()` hook
- Replaced manual `onMouseEnter`/`onMouseLeave` DOM manipulation on Hero social icons with Motion `whileHover`
- Extracted 3x duplicated `<Particles>` fallback in Hero into a single `ParticleFallback` component

### Removed

- Unused polymorphic `as` prop from GlassCard (never used anywhere, had unsafe type cast)
- Redundant Vite config defaults: `fastRefresh`, `jsxRuntime`, `optimizeDeps.include`, `hmr`

## [3.1.0] - 2026-03-12

### Added

- Three.js Canvas pauses (`frameloop="never"`) when hero section scrolls off-screen via `useInView`
- `PerformanceMonitor` auto-degrades: halves particles and hides decorative geometries on FPS drops
- `requestAnimationFrame` throttle guard on GlassCard mouse tracking
- `IntersectionObserver`-based scroll-spy in Nav (replaces per-scroll DOM queries)
- `ResizeObserver` mock in test setup for `lenis/react` compatibility

### Changed

- Consolidated 8 individual `useScroll()` hooks in ParallaxElements into a single shared hook passed via props

## [3.0.0] - 2026-03-12

### Added

- Full TypeScript: converted all 33 source files from JSX/JS to TSX/TS
- Centralized type system in `src/types/index.ts` with 19 data interfaces
- Typed all 22 dataLoader getter functions with proper return types
- `typescript-eslint` for TS-aware linting with zero-warning enforcement
- `@types/react-dom` for proper DOM type support

### Changed

- `tsconfig.json` target upgraded from ES2022 to ES2024
- ESLint config extended with `typescript-eslint` recommended rules, file glob now includes `*.ts`/`*.tsx`

### Removed

- `prop-types` dependency (replaced by TypeScript interfaces throughout)
- Dead files: `.dockerignore` (no Docker), `.nvmrc` (stale Node 19), `.editorconfig` (redundant with Prettier)
- Dead config: `browserslist` block (Vite ignores it), `dist` from clean script and `.gitignore`
- Unused `@testing-library/jest-dom` dependency
- Stale `allowJs`/`checkJs` from tsconfig (no JS files remain)

## [2.5.0] - 2026-03-08

### Added

- Portfolio page with 5-category filtering (Featured, Community, Collab, Others) and open source contributions banner
- Activity timeline visualization for project history
- Smoke tests for app rendering, data loading, project field validation, and certification URL checks

### Changed

- Reorganized projects data into Featured/Collaborative/Other/Community/Open Source categories
- Updated README with new 3D scene, animation, and testing documentation

## [2.4.0] - 2026-03-05

### Added

- CODEOWNERS file
- PR template
- Monthly grouped Renovate configuration (replaces per-package updates)

### Changed

- Domain migration from sagargupta.live to sagargupta.online
- Node version pinned to >=24.11.0
- Security vulnerabilities resolved via pnpm audit

### Removed

- `.dockerignore`, `.nvmrc`, old changelog placeholder

## [2.3.0] - 2026-03-04

### Added

- GitHub Actions CI/CD pipeline: lint, JSON validation, build, security audit, deploy to GitHub Pages
- Custom domain deployment configuration for sagargupta.online/portfolio-react/
- Open Graph image metadata for social sharing
- SPA 404 routing for GitHub Pages

## [2.2.0] - 2026-02-20

### Added

- GitHub activity section with `react-github-calendar` contribution heatmap
- SystemStatus component with live visitor counter via counterapi.dev
- Credly badge sync script (`scripts/sync-credly.js`) with weekly GitHub Actions workflow
- pnpm security overrides for transitive dependency vulnerabilities

## [2.1.0] - 2026-02-18

### Added

- 3D WebGL hero scene with React Three Fiber: particle field (300 desktop / 100 mobile) + 5 floating wireframe geometries
- tsParticles fallback for browsers without WebGL support
- WebGL capability detection with graceful degradation
- `dataLoader.ts` for centralized typed data access (18 getter functions)
- Animated section transitions: gradient-sweep, glow-pulse, beam, geometric-scatter
- Parallax floating shapes (8 elements) with scroll-linked transforms

## [2.0.0] - 2026-02-11

Complete rewrite from Create React App to Vite with glassmorphism design.

### Added

- Vite 7 build system with React 19, replacing Create React App
- Tailwind CSS v4 with CSS-first `@theme` configuration (replaces CSS modules)
- Lenis smooth scroll (replaces React Router -- single-page scroll architecture)
- Glassmorphism UI system: glass cards with hover tilt, cursor glow, animated gradient borders
- 16 Framer Motion animation presets in `src/utils/animations.ts`
- Glass orb parallax background with 6 animated orbs
- Scroll-spy navigation with active section detection and progress indicator
- Keyboard navigation (arrow keys between sections)
- Preloader with progress animation
- Scroll progress bar and back-to-top button
- ErrorBoundary component for runtime error handling
- Footer with Konami code easter egg
- Self-hosted Inter Variable and JetBrains Mono Variable fonts
- `useMediaQuery` and `useReducedMotion` custom hooks (useSyncExternalStore)
- Lazy loading for all 9 page sections below the hero
- Manual chunk splitting: vendor, icons, animations, threejs, particles
- Path aliases: `@`, `@components`, `@pages`, `@data`, `@utils`, `@assets`

### Added (Pages)

- Hero with role cycling, social links, and animated stat counters
- About with bio, highlights grid, and animated statistics
- Experience with interactive timeline and expandable project details
- Education with academic timeline and animated CGPA counters
- Skills with categorized grid and wave cascade animations
- Portfolio with project cards
- Achievements with certifications, learning badges, and competition medals
- Services offering grid
- Contact form via EmailJS with validation and toast notifications

### Removed

- Create React App (react-scripts)
- React Router (replaced by scroll navigation)
- CSS modules and component-level CSS files
- Swiper carousel
- Typewriter effect library
- Theme switching feature (replaced by fixed dark glassmorphism theme)
- DeepSource and SonarCloud integration
- Testimonials section
- web-vitals

## [1.5.0] - 2025-07-26

### Added

- Framer Motion animations across all sections
- ErrorBoundary component
- New CSS architecture with utility-first approach
- GitHub Actions workflows for CI, PR validation, and CodeQL analysis

### Changed

- Major dependency upgrade: React Router v6 to v7, TypeScript 4.9 to 5.9
- Refactored component structure and removed unnecessary React imports
- Updated resume and profile details across all sections
- Accessibility: changed theme container from div to button

### Removed

- Obsolete CI workflows
- Unused Testimonial component

## [1.4.0] - 2025-08-10

### Added

- Achievement page with certifications, learning badges, and coding platform statistics
- Enhanced Contact page with animations and improved layout
- Improved test coverage for Contact and ErrorBoundary components

### Changed

- Updated GitHub Actions workflow for deployment and coverage reporting
- Simplified CI workflow structure

## [1.3.0] - 2024-01-02

### Added

- Theme switching feature with multiple color themes and random theme on start
- Test cases for components
- UI refactoring with improved layout and spacing

### Changed

- Updated resume
- Refactored theme switching logic and form validation
- Updated Prettier configuration

## [1.2.0] - 2023-12-24

### Added

- PropTypes validation across all components (SonarCloud fixes)
- RouterWrapper component for improved routing
- LICENSE (GPL-3.0), SECURITY.md, CODE_OF_CONDUCT.md, CONTRIBUTING.md
- Issue templates

### Changed

- Updated favicon links
- Fixed Contact page regex validation
- Dependency updates and formatting fixes

## [1.1.0] - 2023-07-25

### Added

- Experience section with timeline, features, and mobile view
- Skills section with responsive grid
- Projects section with all project cards and CSS
- Contact page with full UI redesign and EmailJS integration
- Navigation overhaul with mobile hamburger menu and formatting
- GitHub Pages deployment via GitHub Actions (`main.yml`)

### Changed

- Updated for newer dependency versions
- Route configuration for GitHub Pages subpath
- Image optimization via ImgBot

### Fixed

- Navigation mobile view formatting
- Link components (replaced `<a>` with React Router `<Link>`)
- CI workflow configuration

## [1.0.0] - 2022-10-03

### Added

- Initial project scaffolded with Create React App
- Core sections: Hero, About, Services, Portfolio (partial), Contact, Footer
- React Router for page navigation
- DeepSource integration for code quality
- Mobile responsive layout (WIP)
