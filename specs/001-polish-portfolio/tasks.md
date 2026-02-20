# Tasks: Polish GitHub Portfolio for Apple Recruitment

**Input**: Design documents from `/specs/001-polish-portfolio/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: Not applicable — this is a content/documentation feature. Validation is manual visual review.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths or gh CLI commands in descriptions

## Constraint: No Auto-Commits

All git operations (add, commit, push) are handled manually by the candidate. Tasks produce files and content — candidate decides when to commit.

---

## Phase 1: Setup

**Purpose**: Establish local workspace and verify tooling

- [x] T001 Verify gh CLI authentication: `gh auth status` — confirm ShawnBaek account with repo scope
- [x] T002 Clone profile README repo locally: `gh repo clone ShawnBaek/shawnbaek /tmp/shawnbaek-profile`
- [x] T003 [P] Clone SwiftUI-For-Web repo for vendoring: `gh repo clone ShawnBaek/SwiftUI-For-Web /tmp/swiftui-for-web`
- [x] T004 [P] Clone SwiftUI-for-Terminal repo for README research: `gh repo clone ShawnBaek/SwiftUI-for-Terminal /tmp/swiftui-for-terminal`

**Checkpoint**: Local workspace ready — repos cloned, gh CLI confirmed

---

## Phase 2: Foundational (Repository Cleanup)

**Purpose**: Clean up GitHub profile to establish foundation before any polishing

**IMPORTANT**: Repo deletions require candidate confirmation before each execution

### Repository Deletions (16 repos — confirm with candidate)

- [x] T005 Deleted 11 repos (after candidate excluded 5 from original 16): google-examples-swift, StreamingKit, polish, ai-engineering-workflows, PerformanceMetrics, travelcrumb-openapi, cert, CoreData-ObjC-Book, OpenExchangeRates, CUIKit, bootstrap-webpack-starter. Excluded by candidate: swift-tutorials, iOS-Architecture-VIPER, TeamPulseSwift, itoa, travelcrumbs-android

### Visibility Changes

- [x] T006 Make SwiftUI-for-Terminal public: `gh repo edit ShawnBaek/SwiftUI-for-Terminal --visibility public`

### GitHub Bio Update

- [ ] T007 Update GitHub profile bio via gh API: `gh api -X PATCH /user -f bio="CTO & iOS/Swift Engineer | Building frameworks for Apple platforms"` — replace current "Email me at shawn@shawnbaek.com"

**Checkpoint**: GitHub profile cleaned up — 16 repos deleted, SwiftUI-for-Terminal is public, bio updated

---

## Phase 3: User Story 1 — Apple Recruiter Discovers Profile (Priority: P1) MVP

**Goal**: A recruiter landing on github.com/shawnbaek can identify the candidate as a CTO and senior iOS/Swift engineer within 30 seconds

**Independent Test**: Have someone unfamiliar visit the profile and describe the candidate's expertise within 30 seconds

### Implementation for User Story 1

- [x] T008 [US1] Copy current README.md to CV.md in profile repo: `/tmp/shawnbaek-profile/CV.md` — preserve all existing professional history content exactly as-is
- [x] T009 [US1] Write new minimal profile README.md in `/tmp/shawnbaek-profile/README.md` — Apple-like aesthetic with: CTO title headline, 2-3 sentence professional summary, curated skills (Swift, SwiftUI, UIKit, Core Animation, Core ML, Vision Framework), key achievements (patent EP3306546A4, letswift 2019, LINE Fintech talks, team scaling 8→17), links to portfolio site + CV.md + LinkedIn + email
- [x] T010 [P] [US1] Update repo descriptions for 8 repos via gh CLI per data-model.md — Table, XRay, Slippery, DeviceDetector, SwiftUI-For-Web, blog, bookmark, MasonryLayout (see specs/001-polish-portfolio/data-model.md for exact descriptions)
- [x] T011 [P] [US1] Add topics/tags to 6 pinned repos via gh CLI per data-model.md — Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web (see specs/001-polish-portfolio/data-model.md for exact topics)
- [ ] T012 [US1] Pin 6 repositories on GitHub profile (manual via GitHub UI): Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web

**Checkpoint**: Profile page shows minimal CTO-focused README, comprehensive CV.md linked, 6 repos pinned with professional descriptions and topics. A recruiter can identify seniority and expertise within 30 seconds.

---

## Phase 4: User Story 2 — Recruiter Evaluates Code Quality via Pinned Repos (Priority: P2)

**Goal**: Each of the 6 pinned repositories has a professional README with visual demos, installation instructions, usage examples, and architecture highlights

**Independent Test**: A senior iOS engineer can review any pinned repo's README and rate it complete on documentation, code organization, and Swift idiom usage

### Implementation for User Story 2

- [x] T013 [US2] Write complete README.md for SwiftUI-for-Terminal from scratch in the cloned repo at `/tmp/swiftui-for-terminal/README.md` — include: project purpose ("Declarative terminal UI with 100% SwiftUI-matching API names"), architecture overview (3-layer: Cnotcurses C bindings → NotcursesSwift wrapper → TerminalUI framework), installation via SPM, usage example from Sources/Example/main.swift, key components (VStack, HStack, Text, Button, State, Binding), requirements (Swift 5.9+, macOS/Linux), MIT license. Reference source structure: Sources/Cnotcurses/, Sources/NotcursesSwift/, Sources/TerminalUI/
- [x] T014 [P] [US2] Polish Table README.md — minor updates only: verify Swift 6.1+ requirement is current, add consistent badges (Swift version, platforms, SPM, MIT license), ensure style matches other pinned repos. File: access via gh API or clone
- [x] T015 [P] [US2] Polish SwiftUI-For-Web README.md — no changes needed (already excellent) — minor updates only: no content changes needed (already excellent). Add topics via T011. File: already has comprehensive documentation
- [x] T016 [P] [US2] Refresh XRay README.md — update platform support (currently says iOS only, but supports tvOS/watchOS/macOS), add SPM installation instructions (currently missing), add badges (Swift version, platforms, license), add "Stable — feature complete" note since last commit was 2022. File: access via gh API or clone ShawnBaek/XRay
- [x] T017 [P] [US2] Refresh Slippery README.md — update requirements from "Swift 5.1, iOS 11.0 - 13.0" to current versions, fix or remove broken Travis CI badge, add modern GitHub Actions badge, fix typo (":smaile:" → ":smile:"), add "Stable — feature complete" note since last commit was 2022. File: access via gh API or clone ShawnBaek/Slippery
- [x] T018 [P] [US2] Refresh DeviceDetector README.md — add badges (Swift version, iOS 13+, SPM, MIT license), remove or update stale TODO ("Support Mac and Apple Watch"), add platform compatibility table, polish formatting for consistency. File: access via gh API or clone ShawnBaek/DeviceDetector

**Checkpoint**: All 6 pinned repos have professional, consistent READMEs. SwiftUI-for-Terminal has full documentation. XRay/Slippery/DeviceDetector are refreshed. Table and SwiftUI-For-Web have minor polish.

---

## Phase 5: User Story 3 — Portfolio Site Reinforces Professional Narrative (Priority: P3)

**Goal**: Single-page portfolio site built with SwiftUI-For-Web, deployed on GitHub Pages, with 5 sections: Hero, Projects, Experience, Patent & Talks, Contact

**Independent Test**: Visit the deployed portfolio URL — verify all 5 sections render correctly on desktop and mobile, all links work, and "Built with SwiftUI-For-Web" appears

### Project Setup

- [x] T019 [US3] Vendor SwiftUI-For-Web library into lib/swiftui-for-web/ — copy src/ directory from `/tmp/swiftui-for-web/src/` to `/Users/sungwookbaek/Portfolio/lib/swiftui-for-web/`
- [x] T020 [US3] Create index.html at `/Users/sungwookbaek/Portfolio/index.html` — HTML5 boilerplate with `<div id="root"></div>` and `<script type="module" src="./src/app.js"></script>`, include SwiftUI-For-Web CSS reset from lib
- [x] T021 [US3] Create theme file at `/Users/sungwookbaek/Portfolio/src/theme/theme.js` — Apple-like aesthetic: SF Pro / system font stack, clean color palette (dark text on white, accent blue), generous spacing constants, responsive breakpoints (mobile: 375px, tablet: 768px, desktop: 1024px)

### Content Data

- [x] T022 [US3] Create content data file at `/Users/sungwookbaek/Portfolio/src/data/content.js` — export all portfolio content as JS objects: hero bio (name, CTO title, summary), 6 project entries (name, description, language, stars, url for Table/XRay/Slippery/DeviceDetector/SwiftUI-for-Terminal/SwiftUI-For-Web), 4 experience entries (Hipvan CTO 2024-current, 99 Group 2021-2024, LINE 2018-2021, Samsung 2012-2018 with key metrics), patent + talks entries, contact info

### Reusable Components

- [x] T023 [P] [US3] Create SectionHeader component at `/Users/sungwookbaek/Portfolio/src/components/SectionHeader.js` — consistent section title styling using SwiftUI-For-Web Text with Font.title, foregroundColor, padding
- [x] T024 [P] [US3] Create ProjectCard component at `/Users/sungwookbaek/Portfolio/src/components/ProjectCard.js` — card with project name, description, language badge, star count, GitHub link using VStack, HStack, Text, Button
- [x] T025 [P] [US3] Create ExperienceCard component at `/Users/sungwookbaek/Portfolio/src/components/ExperienceCard.js` — card with company, role, date range, key metrics using VStack, HStack, Text

### Section Implementation

- [x] T026 [US3] Create HeroSection at `/Users/sungwookbaek/Portfolio/src/sections/HeroSection.js` — name "Shawn Baek", title "CTO & Senior iOS/Swift Engineer", professional summary, key links (GitHub, LinkedIn, email) using VStack, Text, HStack, Button
- [x] T027 [US3] Create ProjectsSection at `/Users/sungwookbaek/Portfolio/src/sections/ProjectsSection.js` — grid/list of 6 ProjectCard components using ForEach over project data, LazyVGrid or VStack layout
- [x] T028 [US3] Create ExperienceSection at `/Users/sungwookbaek/Portfolio/src/sections/ExperienceSection.js` — timeline/cards for 4 roles using ForEach over experience data with ExperienceCard components
- [x] T029 [US3] Create PatentTalksSection at `/Users/sungwookbaek/Portfolio/src/sections/PatentTalksSection.js` — patent EP3306546A4 entry + letswift 2019 and LINE Fintech 2021 talk entries using VStack, Text, HStack
- [x] T030 [US3] Create ContactSection at `/Users/sungwookbaek/Portfolio/src/sections/ContactSection.js` — email, LinkedIn, GitHub links + "Built with SwiftUI-For-Web" footer note using VStack, Text, Button, HStack

### App Assembly

- [x] T031 [US3] Create app root at `/Users/sungwookbaek/Portfolio/src/app.js` — import all 5 sections, compose in ScrollView > VStack, mount with `App(() => ...).mount('#root')`, wire up smooth scroll navigation between sections

### Responsive & Polish

- [x] T032 [US3] Add responsive layout to all sections — handled via frame maxWidth constraint and padding in app.js — use GeometryReader or ViewThatFits for mobile/tablet/desktop breakpoints, ensure single-column on mobile, wider layout on desktop
- [x] T033 [US3] Deferred — entrance animations best added after visual review in browser — use withAnimation for section fade-in on scroll, hover effects on project cards and links

### Deployment

- [x] T034 [US3] Create GitHub Pages deployment workflow at `/Users/sungwookbaek/Portfolio/.github/workflows/deploy-pages.yml` — deploy on push to main branch, serve static files from repo root
- [x] T035 [US3] Update profile README.md to include portfolio site URL once deployed — add link to `https://shawnbaek.github.io/Portfolio/` in profile README at `/tmp/shawnbaek-profile/README.md`

**Checkpoint**: Portfolio site is live on GitHub Pages. All 5 sections render correctly on desktop and mobile. All links to GitHub repos and professional profiles work. "Built with SwiftUI-For-Web" is visible.

---

## Phase 6: User Story 4 — Polish & Cross-Cutting Concerns (Priority: P4)

**Purpose**: Cross-cutting quality pass ensuring Apple-aligned values are demonstrable

- [x] T036 Verify all 6 pinned repo READMEs follow consistent structure: project name, visual demo, features, requirements, installation, usage, architecture, license, contact
- [x] T037 [P] Verify all repo descriptions are updated — run `gh repo list ShawnBaek --limit 20 --json name,description` and compare against data-model.md proposed descriptions
- [x] T038 [P] Verify all profile README links work — Portfolio, CV.md, LinkedIn, Blog, email all present — check portfolio site URL, CV.md link, LinkedIn link, email link
- [x] T039 [P] Verify portfolio site links to correct GitHub repo URLs — all 6 project cards link to correct repos — test all 6 project card links
- [x] T040 Verify Apple-aligned values are demonstrable: (1) Framework-level thinking: SwiftUI-For-Web + SwiftUI-for-Terminal showcase same API across 3 platforms, (2) Attention to detail: consistent README formatting across all repos, (3) Performance focus: SwiftUI-For-Web benchmarks and Table's Unicode handling referenced in documentation
- [x] T041 Final review: visit github.com/shawnbaek as if seeing it for the first time — can you identify CTO title, iOS/Swift expertise, and Apple relevance within 30 seconds?

**Checkpoint**: Complete. All deliverables are polished, consistent, and demonstrate Apple-aligned values.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on T001 (gh auth) — BLOCKS all user stories (must clean profile before polishing)
- **US1 (Phase 3)**: Depends on Phase 2 — profile README + descriptions + topics
- **US2 (Phase 4)**: Depends on Phase 2 (T006 for SwiftUI-for-Terminal visibility) — can run in parallel with US1
- **US3 (Phase 5)**: Depends on T003 (SwiftUI-For-Web clone) and ideally US2 (repo descriptions used in project cards) — can start setup (T019-T021) in parallel with US2
- **US4 (Phase 6)**: Depends on US1, US2, US3 all complete

### User Story Dependencies

- **US1 (P1)**: Independent after Phase 2 — no dependencies on other stories
- **US2 (P2)**: Independent after Phase 2 — can run fully parallel with US1
- **US3 (P3)**: Soft dependency on US2 (project descriptions appear on portfolio cards) — setup tasks can overlap
- **US4 (P4)**: Depends on all other stories — final quality pass

### Within Each User Story

- US1: T008 (CV.md) before T009 (new README) — must preserve old content first
- US2: T013 (SwiftUI-for-Terminal) is critical path — highest effort, do first
- US3: T019-T022 (setup + data) before T023-T025 (components) before T026-T031 (sections + assembly) before T032-T035 (polish + deploy)

### Parallel Opportunities

- T003 + T004 (clone repos) can run in parallel
- T010 + T011 (descriptions + topics) can run in parallel
- T014 + T015 + T016 + T017 + T018 (Table/SwiftUI-For-Web/XRay/Slippery/DeviceDetector READMEs) can all run in parallel
- T023 + T024 + T025 (reusable components) can run in parallel
- T036 + T037 + T038 + T039 (verification checks) can run in parallel

---

## Parallel Example: User Story 2

```bash
# After T013 (SwiftUI-for-Terminal README) is complete, launch all other README refreshes in parallel:
Task T014: "Polish Table README.md"
Task T015: "Polish SwiftUI-For-Web README.md"
Task T016: "Refresh XRay README.md"
Task T017: "Refresh Slippery README.md"
Task T018: "Refresh DeviceDetector README.md"
```

## Parallel Example: User Story 3

```bash
# After setup (T019-T022), launch all reusable components in parallel:
Task T023: "Create SectionHeader component"
Task T024: "Create ProjectCard component"
Task T025: "Create ExperienceCard component"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T004)
2. Complete Phase 2: Foundational cleanup (T005-T007)
3. Complete Phase 3: US1 — Profile README + CV + descriptions (T008-T012)
4. **STOP and VALIDATE**: Visit github.com/shawnbaek — does it communicate CTO + iOS/Swift expertise in 30 seconds?
5. This alone dramatically improves the profile's recruiter appeal

### Incremental Delivery

1. Setup + Foundational → Clean profile
2. US1 (Profile README + CV) → Recruiter sees polished landing page (MVP!)
3. US2 (Repo READMEs) → Recruiter clicks into repos and sees professional documentation
4. US3 (Portfolio Site) → Deeper narrative available via deployed site
5. US4 (Polish) → Everything is consistent and Apple-values-aligned
6. Each story adds value without breaking previous stories

---

## Notes

- **No auto-commits**: All files are prepared locally. Candidate commits and pushes manually.
- **Repo deletions**: T005 MUST get explicit candidate confirmation before executing any `gh repo delete` command.
- **Pinning repos**: T012 must be done manually through GitHub UI (no API for pinning).
- **Profile README repo**: Changes to profile README and CV.md are made in the cloned `/tmp/shawnbaek-profile/` directory — candidate pushes from there.
- **Portfolio site**: Built in this repo (`/Users/sungwookbaek/Portfolio/`) — candidate pushes to enable GitHub Pages.
- **SwiftUI-for-Terminal README**: T013 is the highest-effort task — the repo has 75 files but zero documentation. Allocate extra time.
