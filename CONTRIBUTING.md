# Contributing

This is a React and TypeScript portfolio with JSON content, reusable UI components, and ten page sections. Start with the file map below, then follow the recipe for the change you want to make.

## Run locally

Use Node.js 26 or newer and the pnpm version in the `packageManager` field of [package.json](package.json).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000/portfolio-react/](http://localhost:3000/portfolio-react/). The `/portfolio-react/` base path is intentional and is also used by GitHub Pages.

Environment variables are optional. To disable analytics locally, copy [.env.example](.env.example) to `.env.local` and set `VITE_ANALYTICS_ENABLED=false`. The site is a client application: keep secrets out of JSON content and `VITE_*` variables.

## Find the right file

| Change                                                   | Start here                                                                                                                       |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Name, introduction, bio, social links, or impact figures | [data/personal.json](data/personal.json)                                                                                         |
| Stats band headings, tile labels, or tile notes          | `stats` in [data/personal.json](data/personal.json)                                                                              |
| Section titles, subtitles, or More-menu blurbs           | [data/sections.json](data/sections.json)                                                                                         |
| Nav, hero button, footer, palette or CV viewer wording   | [data/ui.json](data/ui.json)                                                                                                     |
| Jargon tooltip terms and definitions                     | [data/glossary.json](data/glossary.json)                                                                                         |
| "How it's built" pin copy                                | [data/annotations.json](data/annotations.json) (pin ids and selectors: [annotations.ts](src/constants/annotations.ts))           |
| News feed items                                          | [data/news.json](data/news.json)                                                                                                 |
| Projects and open source contributions                   | [data/projects.json](data/projects.json)                                                                                         |
| Work history or education                                | [data/experience.json](data/experience.json), [data/education.json](data/education.json)                                         |
| Skills, credentials, or services                         | [data/skills.json](data/skills.json), [data/achievements.json](data/achievements.json), [data/services.json](data/services.json) |
| Contact links or public EmailJS identifiers              | [data/contact.json](data/contact.json)                                                                                           |
| Hero, navigation, or footer layout                       | [src/components/layout/](src/components/layout)                                                                                  |
| A page section                                           | [src/pages/](src/pages)                                                                                                          |
| Shared buttons, cards, modals, or section headings       | [src/components/ui/](src/components/ui)                                                                                          |
| Colors, typography, spacing, or motion values            | [src/index.css](src/index.css), [src/constants/theme.ts](src/constants/theme.ts)                                                 |
| Section order and navigation labels                      | [src/constants/sections.ts](src/constants/sections.ts)                                                                           |
| Application composition and lazy imports                 | [src/App.tsx](src/App.tsx)                                                                                                       |
| Data contracts and typed accessors                       | [src/types/index.ts](src/types/index.ts), [src/data/](src/data)                                                                  |
| Shared skill icons, project dates, or link helpers       | [src/utils/skillIcons.ts](src/utils/skillIcons.ts), [src/utils/projectMetadata.ts](src/utils/projectMetadata.ts)                 |
| Shared state, scrolling, breakpoints, or focus behavior  | [src/hooks/](src/hooks)                                                                                                          |
| Automated checks                                         | [Tests](src/__tests__), [scripts/validate-data.js](scripts/validate-data.js)                                                     |

The page entry points match these sections:

| Section    | Entry point                                              |
| ---------- | -------------------------------------------------------- |
| About      | [About.tsx](src/pages/about/About.tsx)                   |
| Experience | [Experience.tsx](src/pages/experience/Experience.tsx)    |
| Education  | [Education.tsx](src/pages/education/Education.tsx)       |
| Skills     | [Skill.tsx](src/pages/skill/Skill.tsx)                   |
| Projects   | [Projects.tsx](src/pages/projects/Projects.tsx)          |
| Awards     | [Achievement.tsx](src/pages/achievement/Achievement.tsx) |
| Services   | [Services.tsx](src/pages/services/Services.tsx)          |
| Stats      | [Stats.tsx](src/pages/stats/Stats.tsx)                   |
| News       | [News.tsx](src/pages/news/News.tsx)                      |
| Contact    | [Contact.tsx](src/pages/contact/Contact.tsx)             |

## How the code fits together

Content flows from `data/*.json` through typed getters in `src/data/` into page sections and layout components. Keep editable portfolio content in JSON and import the relevant domain module, such as `@data/projects`.

Modules in the entry chunk (`App.tsx`, the nav, the hero, the intro splash and the fixed controls) import `@data/copyShell` instead of `@data/personal`, `@data/ui` or `@data/sections`. It holds only the fields listed in [copyShellSlices.ts](src/data/copyShellSlices.ts), which `copyShellPlugin.js` slices out of the JSON at build time, so a new field the first screen shows goes into that list; type-check fails if an entry module reads a field the list leaves out, and the build fails if the entry pulls in one of the full files.

`App.tsx` assembles the hero, sections, footer, and providers. `DeferredSection` owns each section's stable anchor and loading/error boundary. `PageSection` supplies the section heading, spacing, and entrance animation. Navigation loads the sections before its destination and then scrolls to the stable anchor.

Keep components used by one section beside that section. Put reusable UI in `src/components/`, shared behavior in `src/hooks/`, and pure helpers or icon registries in `src/utils/`. Shared components, hooks, utilities, and data modules must not import from `src/pages/`; ESLint checks this boundary.

When state describes one lifecycle (loading, sending, copied), keep it in one value whose type lists every state, not in several booleans that must be kept in step by hand: two flags that should never both be true eventually are. A runtime fetch uses `LoadState<T>` from [loadState.ts](src/types/loadState.ts), a copy control uses [useCopyFeedback](src/hooks/useCopyFeedback.ts), and a lifecycle driven by several events gets a reducer beside its component, like the contact form's [sendState.ts](src/pages/contact/sendState.ts), whose header draws the transitions. Independent facts (a menu that is open, the active filter, a one-way "mounted" flag) stay plain `useState`.

Use the existing import aliases (`@components`, `@pages`, `@hooks`, `@utils`, `@data`) across folders and relative imports within a feature. Aliases are defined in both [tsconfig.json](tsconfig.json) and [vite.config.js](vite.config.js).

## Common edits

### Update existing content

Edit the relevant JSON record and run `pnpm validate:data`. Keep existing IDs when editing a record so its associated cover and React state remain attached to the same item.

The hero's latest-work line and the Stats section derive their values from the content. Update the source records instead of copying those values into components.

The hero's rotating line comes from `hero_taglines` in [data/personal.json](data/personal.json). Keep at least one non-empty line. Full Motion rotates the lines every three seconds while the hero is visible; Reduced Motion shows the first line.

Experience and education logos are mapped in [orgLogos.tsx](src/utils/orgLogos.tsx), with local images in `src/assets/logos/`. Updating this mapping updates both the cards and experience detail headers.

Experience, Positions of Responsibility and Education render one card, built like the project and service cards: [TimelineEntry.tsx](src/components/ui/TimelineEntry.tsx) lays out the row (date column, node, card) and the card's right column, which holds a role's scene edge to edge or a position's or degree's chips; below 1024px the scene becomes a strip on top and the chips move into the body. [EntryHeader.tsx](src/components/ui/EntryHeader.tsx) draws the logo tile, name, label and title, and [EntryDetails.tsx](src/components/ui/EntryDetails.tsx) the chips and bullets. Change the card there so the three lists stay alike; each section passes only its content (a role's scene, a degree's CGPA and coursework).

The personal Maker mark uses [maker.json](src/assets/brand/maker.json) for its shared drawing and colors. Render it with [MakerMark.tsx](src/components/ui/MakerMark.tsx); only the hero enables expressions. After editing the drawing, run `pnpm brand:icons` to refresh the browser and app icons. See the [brand notes](src/assets/brand/README.md) for sizes and motion behavior.

### Add or remove a project

1. Add a record to one of `featured_projects`, `community_projects`, `collaborative_projects`, or `other_projects` in [data/projects.json](data/projects.json). The list decides who reads the record (`featured_projects` also puts it under the Featured chip, and the profile README is generated from these lists). Set `group` to what the project is: `Agents`, `Cloud`, `Apps`, `Tools` or `Learning`; it picks the filter chip and the card color. Copy a neighboring record's shape and choose a numeric ID unused across all four lists. Dates use a full month and year, such as `"September 2026"`. Set `status` to `active` (in production or shipping releases), `beta` (early, partial or unreleased) or `complete` (finished, maintenance only); the validator rejects anything else. Leave `version` out: the weekly live-data sync fills it in for active and beta projects.
2. Add the same ID to `COVER_BY_ID` in [coverRegistry.ts](src/pages/projects/covers/coverRegistry.ts). Every project requires exactly one registered cover. For example, an entry inside that object can be `1000: { Scene: WebAppScene, variant: "directory" },` when the new record has ID `1000`.
3. Every cover is an animated scene (screenshots were retired in 4.18.0). Reuse an existing scene and supported variant when the project shares its mechanism, or add a new one beside the registry. A scene shows the repo's real mechanism with its own nouns, and for a deployed app it also echoes the real UI's layout (shared drawing parts are in `covers/kit/`). `ProjectCover` enlarges every scene by a tenth; set `fullBleed` on the registry entry of one already drawn to the edges.
4. Featured projects can add an optional `case_study` object (`problem`, `built`, `decisions` as 2 to 4 short phrases, `outcome`) that renders as the At a glance brief; write it only from the entry's own text and the repo's README. Experience projects accept the same field.
5. Experience roles and their engagements can name an animated scene with an optional `scene` key in [data/experience.json](data/experience.json). The available keys and their lazy components are in [sceneRegistry.ts](src/pages/experience/scenes/sceneRegistry.ts); `pnpm validate:data` rejects a key that is not registered. A role's scene plays on its timeline card; an engagement's scene is the banner on its card in the details view.
6. The skill counts and links in Skills and Focus Areas come from `tools_tech` ([projectSkills.ts](src/utils/projectSkills.ts)), so name a technology there as it is named in [data/skills.json](data/skills.json).
7. Run `pnpm validate:data`, then check the project in its group and the All filter. Open its detail modal and verify its source/demo links.
8. When removing a project, remove both its JSON record and its cover registration. Remove an image import or asset only when no remaining cover uses it.

The validator reports `missing project id` for a JSON record without a cover and `orphan project id` for a cover without a record. Keep registry keys as numeric literals, matching the existing entries.

### Change the project groups

The groups are the entries after `Featured` in `FILTERS` ([projectConstants.ts](src/pages/projects/projectConstants.ts)). A new one needs its `ProjectGroup` type in [types/index.ts](src/types/index.ts), a color in `GROUP_COLORS`, a count in `COUNTS` ([Projects.tsx](src/pages/projects/Projects.tsx)) and a label under `projects.filters` in [data/sections.json](data/sections.json); TypeScript and `pnpm validate:data` name whichever is missing.

### Choose the spotlight project

Set the top-level `spotlight_project_id` in [data/projects.json](data/projects.json) to the numeric ID of a record in `featured_projects`. For example, `"spotlight_project_id": 49` selects SageMaker Image Classification MLOps (the current spotlight), and `15` selects Ledger Sync.

The selected project appears first with a Spotlight label and a wide desktop card. The remaining featured projects stay sorted by date. Search results and other groups use the regular date-sorted grid.

Set the value to `null` or remove the setting to disable the spotlight. If you remove the selected project or move it out of `featured_projects`, update this setting too. `pnpm validate:data` rejects invalid IDs.

### Add a skill or change its icon

Add the skill name to its category in [data/skills.json](data/skills.json). To give it an icon, add the exact name to `SKILL_ICONS` in [src/utils/skillIcons.ts](src/utils/skillIcons.ts). A skill without a registered icon still renders as text. AWS services go in the `aws` category by their short name ("EC2", "Config") and take the AWS glyph automatically. Every category renders as a moving rail (the three secondary ones with the small chips); give a long primary category a second rail with `rails: 2` in `CATEGORY_CONFIG` ([src/pages/skill/Skill.tsx](src/pages/skill/Skill.tsx)). A category's heading is its `label` in the `categories` map of the same JSON file; a new category needs one, and `pnpm validate:data` fails without it.

The `hero_stack` list in the same JSON file controls the floating hero artwork. Each listed name must also appear in a primary skill category; validation checks that the list contains 10 to 14 unique entries.

### Edit or add a section

For an existing section, start with its entry point in the table above and follow its local component imports.

The project showcase has its own [projects.css](src/pages/projects/projects.css) for the search toolbar, cards, contributions, and responsive featured layout. The service grid uses [services.css](src/pages/services/services.css), and the competition results use [achievements.css](src/pages/achievement/achievements.css). Shared section headings, text actions, and disclosures are styled in `src/index.css`.

Use `subsection-heading` for a left-aligned group title with an icon and optional `subsection-count`. Use `dashed-rule` for smaller category labels with a trailing divider. Skills keep centered category labels and chips.

Competition results remain in [data/achievements.json](data/achievements.json). Titles starting with `1st Place -`, `2nd Place -`, or `3rd Place -` appear under Podium finishes; all other entries appear under Other results. [CompetitionResult.tsx](src/pages/achievement/CompetitionResult.tsx) renders the placement, event, and metadata.

For a new section:

1. Create its component under `src/pages/` and use `PageSection` for its heading and content layout.
2. Add its ID, navigation label, and surface to `CONTENT_SECTIONS` in [sections.ts](src/constants/sections.ts).
3. Add its `title` and `subtitle` (and an optional More-menu `blurb`) to [data/sections.json](data/sections.json) under the same ID, in page order. A title may mark one word as `*accent*`; `pnpm validate:data` fails on a missing ID, a wrong order, or a second accent.
4. Add its lazy import and component mapping in [App.tsx](src/App.tsx). Keep the same ID in the component's `PageSection` props.
5. Let `DeferredSection` own the HTML anchor. Do not add a second element with that ID.
6. Update the application-shell tests and verify navigation to the new section, including a direct `#section-id` reload.

### Add a service

Add a record to [data/services.json](data/services.json) with a new stable `key`. The key, not the title, picks the card's art: add it to the `ServiceKey` type in [src/types/index.ts](src/types/index.ts), map it to a canvas in `ANIM_MAP` in [ServiceAnimation.tsx](src/pages/services/ServiceAnimation.tsx), and to a title icon in `SERVICE_ICONS` in [servicesConstants.ts](src/pages/services/servicesConstants.ts). `pnpm validate:data` reads the keys from `ServiceAnimation.tsx` and fails on a missing or unknown one. An optional `related` links the card to projects: `{ "skill": "Terraform" }` for the ones that use a skill, or `{ "group": "Agents" }` for a whole group. Service animations live in `src/pages/services/animations/` and draw on one of two canvases. The lead card (the first record, listed in `WIDE_ART`) uses 160 x 80 and spans the full row on desktop. Every other key is in `ADAPTIVE_ART`: it uses 80 x 112 beside the copy and 160 x 80 in the phone strip, and gets `wide` to tell them apart. Give such a scene one `TALL` and one `WIDE` layout and the same beats on both, and let it rest on its finished picture (`back` and `EMPTIED` in `canvasKit.ts`), because Reduced holds the first frame. It holds it with no transform, so place each part where it rests (offset 0, scale 1) and check it on `pnpm build` plus `pnpm preview`: the dev server can hide a misplaced part. Scene labels use `MICRO_LABEL` or `LABEL_SIZE` from `canvasKit.ts`, so they render at the project covers' 8 px at any scale, and neutral chrome uses the kit's `CHROME_*` tokens.

### Change styles or motion

Global CSS variables, Tailwind theme values, and shared CSS classes live in [src/index.css](src/index.css). JavaScript colors, breakpoints, and animation values live in [theme.ts](src/constants/theme.ts). Keep corresponding values consistent when changing the theme.

Use `useMotionPreference` for Full/Reduced behavior. Full is the default; Reduced freezes decorative movement and uses native scrolling. Preserve interactive component state when switching preferences. Only decorative artwork should be keyed by the motion preference.

Loops pause while they are out of view. Sections, the hero, the footer, the cover and scene slots and the rails already call `usePauseOffscreen(ref)`; give any new looping host its own call. Lenis runs its frame loop only during a smooth scroll (`useLenisOnDemand`), so keep `autoRaf: false` in `App.tsx`. Every infinite loop in a cover, experience scene or Focus Areas canvas takes `driver: sceneDriver` from `@utils/sceneClock` in its transition (the kit's `loopProps` already does), so it runs on the shared 60 Hz scene clock on fast screens; the slots call `useSceneClock`.

Use [Disclosure.tsx](src/components/ui/Disclosure.tsx) for expandable content. Its native `details` element owns keyboard interaction and open state; CSS animates the chevron and content entrance. Use the shared `text-action` and `action-arrow` classes for text buttons with matching hover and keyboard feedback.

Check the affected section at phone and desktop widths, with keyboard navigation and in both motion modes.

### Add a footer scene

The footer plays one scene above its switcher. A scene is a plain DOM module (CSS and Web Animations, no React) that implements `FooterSceneMount` from [scenes/types.ts](src/components/layout/Footer/scenes/types.ts); that file is the contract. The footer's shell owns the switcher, the end line, the email control, the social links and the legal lines. A scene:

- builds inside the empty `stage` it is given and never reaches outside it; the stage already has its final size (360px tall at 768px and wider, 300px below), so read the size from layout and watch it with a `ResizeObserver`, and never change the footer's height;
- calls `ctx.ready()` once, when its first frame can be seen, and takes every visible or screen-reader string from `ctx.copy`;
- follows `ctx.reduced` and `handle.setReduced`: Reduced shows one composed still with nothing moving. The OS setting is never read;
- holds every timer and animation while `handle.setVisible(false)` is in force, and removes every node, listener, timer, observer and animation in `handle.destroy()`;
- answers the email control through the optional `handle.email` events (`holdStart`, `holdCancel`, `copied`, `slide`, `slideEnd`) and `ctx.email` (`pulse`, `arrive`, `underline`, `rect`); `ctx.endLine.rect()` tells it where the end line's words are, so anything it sends to the control can pass beside them;
- builds DOM with `createElement` and `textContent`, keeps motion on `transform` and `opacity`, and prefixes its class names (`rt-`, `st-`, `pn-`, `cr-` are taken).

To add one:

1. Add its id to `FOOTER_SCENE_IDS` in [scenes/types.ts](src/components/layout/Footer/scenes/types.ts). The order is the switcher's order and the first id is the default.
2. Create `scenes/<id>/` with an `index.ts` that exports `mount`, and a stylesheet with its own class prefix.
3. Add its lazy import to `FOOTER_SCENES` in [scenes/registry.ts](src/components/layout/Footer/scenes/registry.ts), so it ships as its own chunk.
4. Add its copy under `footer.scenes.<id>` in [data/ui.json](data/ui.json) (at least `name`, which labels the switcher, and `label`, which describes the picture to a screen reader). Type it in `FooterScenesCopy` in [src/types/index.ts](src/types/index.ts) and list its keys and placeholders under `footer.scenes` in [scripts/validate-data.js](scripts/validate-data.js); `pnpm validate:data` fails on a missing or unknown key.
5. Art goes under `src/assets/footer/` with its origin recorded in that folder's [README](src/assets/footer/README.md); a scene loads only the files it shows, because most visitors are on phones.

Check it at 375, 473 and 1280px in Full and Reduced, with the switcher, a swipe, and a hold and a slide on the email control.

`VariantSwitcher` ([src/components/ui/VariantSwitcher.tsx](src/components/ui/VariantSwitcher.tsx)) and `useStoredChoice` ([src/hooks/useStoredChoice.ts](src/hooks/useStoredChoice.ts)) are not footer-specific: another section can offer a choice of versions the same way, with the caller owning the choice and its localStorage key.

## Design directions already tried

These were built, seen on the real page and dropped. Check this list before proposing a redesign or a new visual language, and pilot anything new on one surface first, as an addition beside the current design rather than a replacement for it.

| Date       | Direction                                                                                    | Outcome                                                                                                        |
| ---------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 2026-06-14 | Premium-dark reskin                                                                          | Reverted; the next redesign started from scratch                                                               |
| 2026-06-28 | `backdrop-filter` blur on scrolling surfaces                                                 | Removed for scroll jank; gradients instead                                                                     |
| 2026-07-11 | Ground-up "transactions" concept                                                             | Rejected before 4.0.0; the existing design was kept and refined                                                |
| 2026-07-14 | WebGL / Three.js background                                                                  | Removed in 4.0.0; no Three.js since                                                                            |
| 2026-09-05 | Following the OS reduced-motion setting                                                      | Replaced by two explicit modes, Full (default) and Reduced                                                     |
| 2026-09-17 | Kinfolk as a featured project                                                                | Kept out of Featured                                                                                           |
| 2026-09-18 | Story page (long-form personal story)                                                        | Built 2026-08-17, hidden 2026-09-15, deleted 2026-09-18                                                        |
| 2026-09-23 | A site-wide UI/UX pass                                                                       | Reverted whole                                                                                                 |
| 2026-10-09 | Generated 3D and anime avatar renders                                                        | Rejected; on 2027-01-01 the About bust was redrawn from his photos in the pose sheet's comic style             |
| 2026-10-09 | A separate public data repo                                                                  | Rejected; data stays in `data/*.json` here                                                                     |
| 2026-10-18 | Screenshots as project covers                                                                | Replaced by an animated scene per project                                                                      |
| 2026-10-24 | Hairline isometric figures on project covers, experience scenes and Focus Areas cards (#268) | Closed unmerged; the Motion scenes stay. The kit is kept on branch `feat/hairline-figures` for a new placement |
| 2026-10-25 | Researched rewrite of the headline, taglines and About                                       | Rejected; copy stays in the owner's own words                                                                  |
| 2026-10-25 | Moving SVG loops to WAAPI for idle CPU                                                       | Measured no gain; loops pause off-screen and share one 60 Hz clock instead                                     |
| 2026-11-14 | Hairline line figures on the Education cards                                                 | Reverted before merge; the cards keep their coursework chips                                                   |

Generated art of invented people is allowed where it reads global and modern, as in the footer scenes (see [src/assets/footer/README.md](src/assets/footer/README.md)). The owner's own likeness is never generated or redrawn: his figure comes only from his own pose sheet.

## Verify your change

```sh
pnpm check
pnpm build
```

`pnpm check` runs formatting, lint, TypeScript, tests, and data validation. `pnpm build` validates the data again and writes the production site to `build/`.

For a focused test run, pass a file after `test`, for example:

```sh
pnpm test src/__tests__/navigation-state.test.tsx
```

If formatting fails, format the files you changed with `pnpm exec prettier --write <files>`. Keep tests focused on user behavior and data rules.

Before opening a pull request, describe what changed and how you checked it using the [PR template](.github/pull_request_template.md). Include browser verification for visible or interactive changes.

### Dependency audit

`pnpm exec node scripts/audit-dependencies.js` runs the same audit as CI. The registry flags `picomatch` 4.0.7 because it evaluates published versions. This repository carries a pnpm patch that disables the two repeating extglob operators in its build tools. CI accepts this one advisory only after checking every installed copy. Other high or critical advisories, an unavailable audit service, or a fixed version listed in the advisory fail the check.

When a fixed release is available, update the dependency, remove the local patch and restore the direct `pnpm audit --audit-level=high` step. [Upstream advisory](https://github.com/advisories/GHSA-fc5q-39xc-vjpf)

## Generated assets and deployment

`node_modules/`, `build/`, and `graphify-out/` are generated or local files and are ignored by Git. The resume PDF and its page images under `public/` are generated from the latest `latex-resume` release.

Use `pnpm fetch:resume` when working on the CV viewer locally. It needs network access, and it fails when the latest release tag cannot be resolved (the PDF and the web view must come from the same tag). Normal application development and pull request builds do not require fetching the resume. See [scripts/prepare-resume.js](scripts/prepare-resume.js) for that pipeline.

[CI](.github/workflows/ci-cd.yml) runs the code and data checks for pull requests. Verified builds from `main` fetch the resume and deploy to GitHub Pages: on a push, on a manual run, and from a check scheduled every six hours (GitHub runs it about twice a day in practice) that rebuilds the CV only when the latest `latex-resume` release tag differs from the one the live site serves. The weekly Credly and live-data syncs open pull requests and dispatch CI on their branch; a run on any branch other than `main` never deploys. Keep Vite's `/portfolio-react/` base path and `build/` output aligned with that workflow.
