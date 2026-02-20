# Implementation Plan: Polish GitHub Portfolio for Apple Recruitment

**Branch**: `001-polish-portfolio` | **Date**: 2026-02-18 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-polish-portfolio/spec.md`

## Summary

Polish the GitHub profile (github.com/shawnbaek) to attract Apple recruiters and engineering managers for Senior/Staff iOS Engineer and Engineering Manager roles. The work spans 4 areas: (1) minimal profile README + CV file, (2) professional READMEs for 6 pinned repos, (3) single-page portfolio site built with SwiftUI-For-Web deployed on GitHub Pages, (4) repo cleanup (delete 16 repos, update descriptions/topics, make SwiftUI-for-Terminal public).

## Technical Context

**Language/Version**: JavaScript (ES Modules) for portfolio site; Markdown for READMEs/CV
**Primary Dependencies**: SwiftUI-For-Web v1.1.0-beta (candidate's own library — zero external deps)
**Storage**: N/A — static content only
**Testing**: Manual visual review; local dev server (`python3 -m http.server`)
**Target Platform**: GitHub Pages (static site), GitHub profile (markdown rendering)
**Project Type**: Static web site + documentation
**Performance Goals**: Portfolio site loads in <3s on 3G; profile README renders cleanly on GitHub mobile/desktop
**Constraints**: No auto-commits (candidate handles all git ops); no build tooling (pure ES modules); no paid hosting
**Scale/Scope**: 1 portfolio site (5 sections), 6 repo READMEs, 1 profile README, 1 CV file, ~13 repo description updates, 16 repo deletions

## Constitution Check

*No constitution file exists. No gates to enforce. Proceeding.*

## Project Structure

### Documentation (this feature)

```text
specs/001-polish-portfolio/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0: technology research
├── data-model.md        # Phase 1: content model + repo descriptions
├── quickstart.md        # Phase 1: setup & dev commands
├── contracts/           # Phase 1: N/A (no API contracts — static content)
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 output (via /speckit.tasks)
```

### Source Code (repository root)

```text
Portfolio/
├── index.html                  # Portfolio site entry point
├── src/
│   ├── app.js                  # App root — mounts SwiftUI-For-Web app to #root
│   ├── sections/
│   │   ├── HeroSection.js      # Section 1: Name, CTO title, bio, links
│   │   ├── ProjectsSection.js  # Section 2: 6 pinned repo cards
│   │   ├── ExperienceSection.js # Section 3: Professional timeline
│   │   ├── PatentTalksSection.js # Section 4: Patent + conference talks
│   │   └── ContactSection.js   # Section 5: Contact info + "Built with SwiftUI-For-Web"
│   ├── components/
│   │   ├── ProjectCard.js      # Reusable project card
│   │   ├── ExperienceCard.js   # Reusable experience entry
│   │   └── SectionHeader.js    # Consistent section headers
│   ├── data/
│   │   └── content.js          # All portfolio content as data objects
│   └── theme/
│       └── theme.js            # Color palette, fonts, spacing (Apple-like aesthetic)
├── lib/
│   └── swiftui-for-web/        # Vendored SwiftUI-For-Web library
├── assets/
│   └── images/                 # Project screenshots, profile photo (if used)
├── .github/
│   └── workflows/
│       └── deploy-pages.yml    # GitHub Pages deployment workflow
└── specs/                      # Feature specs (existing)
```

**Structure Decision**: Single static web project. No backend, no build step. SwiftUI-For-Web is vendored into `lib/` for self-contained deployment. Content is separated into `data/content.js` so portfolio text can be updated without touching component code.

## Implementation Phases

### Phase 1: GitHub Cleanup & Profile Foundation (P1 — Highest Priority)

This phase establishes the clean profile foundation that all other work builds on.

**1.1 Repository Cleanup (via gh CLI)**
- Delete 16 confirmed repositories (requires candidate confirmation per repo)
- Make SwiftUI-for-Terminal public: `gh repo edit ShawnBaek/SwiftUI-for-Terminal --visibility public`
- Update GitHub profile bio: include CTO title and iOS/Swift expertise

**1.2 Repository Descriptions (via gh CLI)**
- Update descriptions for all 13 public repos (see data-model.md for proposed descriptions)
- Add topics/tags to all 6 pinned repos (see data-model.md for topic lists)

**1.3 Profile README (shawnbaek/shawnbaek repo)**
- Move current README.md content to CV.md (preserve complete professional history)
- Write new minimal README.md with Apple-like aesthetic:
  - CTO & Senior iOS/Swift Engineer headline
  - 2-3 sentence professional summary
  - Curated skill highlights (not exhaustive)
  - Key achievements: patent, conference talks, team scaling 8→17
  - Links: portfolio site, CV.md, LinkedIn, email
- Pin 6 repos: Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web

### Phase 2: Pinned Repository READMEs (P2)

Polish each of the 6 pinned repos with professional READMEs following a consistent template.

**2.1 SwiftUI-for-Terminal README (Critical — currently has NO readme)**
- Write complete README from scratch
- Include: project purpose, architecture overview (3-layer: C bindings → Swift wrapper → SwiftUI-like framework), installation (SPM), usage examples, screenshot/demo, requirements, license
- This is the most work — the repo has 75 files across a sophisticated architecture but zero documentation

**2.2 Table README (Low effort — already excellent)**
- Minor polish: add badges, verify Swift version, ensure consistent style with other pinned repos
- Add topics/tags

**2.3 SwiftUI-For-Web README (Low effort — already excellent)**
- Minor polish only: add topics/tags
- Already has extensive documentation, benchmarks, and live demos

**2.4 XRay README Refresh**
- Update requirements (currently references iOS only, but supports tvOS/watchOS/macOS per description)
- Add SPM installation instructions (currently missing)
- Add badges, Swift version requirements, license info
- Note: last commit 2022 — consider adding a "Maintenance" note

**2.5 Slippery README Refresh**
- Update requirements (currently says "Swift 5.1, iOS 11.0 - 13.0" — extremely outdated)
- Fix Travis CI badge (likely broken)
- Add modern platform requirements
- Fix typo (":smaile:" → ":smile:")
- Note: Pods directory is checked into git (bad practice but out of scope to fix)

**2.6 DeviceDetector README Refresh**
- Add badges (Swift version, platforms, SPM, license)
- Remove or update stale TODO ("Support Mac and Apple Watch")
- Add platform compatibility table
- Polish formatting for consistency

### Phase 3: Portfolio Site (P3)

Build single-page portfolio site with SwiftUI-For-Web.

**3.1 Project Setup**
- Vendor SwiftUI-For-Web library into `lib/swiftui-for-web/`
- Create `index.html` with `<script type="module">` entry point
- Set up GitHub Pages deployment workflow
- Create theme (Apple-like: clean typography, generous whitespace, subtle animations)

**3.2 Section Implementation**
- Hero Section: Name, CTO title, professional summary, key links
- Projects Section: 6 project cards with name, description, language badge, stars, GitHub link
- Experience Section: Timeline/cards for Hipvan CTO, 99 Group, LINE, Samsung with key metrics
- Patent & Talks Section: Patent EP3306546A4, letswift 2019, LINE Fintech 2021
- Contact Section: Email, LinkedIn, GitHub + "Built with SwiftUI-For-Web" footer

**3.3 Content & Data**
- All portfolio content in `data/content.js` (single source of truth)
- Project cards pull from pinned repo metadata
- Experience entries with key metrics (team scaling, crash-free rates, products launched)

**3.4 Responsive & Polish**
- Mobile-first responsive layout
- Smooth scroll navigation between sections
- Subtle entrance animations (using SwiftUI-For-Web's withAnimation)
- Test on mobile viewport, tablet, and desktop

**3.5 Deployment**
- Configure GitHub Pages for this repo
- Verify deployed site loads correctly
- Link portfolio URL from profile README

### Phase 4: Apple-Aligned Values Polish (P4)

Cross-cutting quality pass across all deliverables.

**4.1 Consistency Check**
- All 6 pinned repo READMEs follow consistent structure and style
- All repo descriptions are professional and clear
- Profile README links are all valid
- Portfolio site links to correct repo URLs

**4.2 Apple Values Signals**
- Ensure at least 3 Apple-aligned values are demonstrable:
  1. **Framework-level thinking**: SwiftUI-For-Web + SwiftUI-for-Terminal (same API, three platforms)
  2. **Attention to detail**: Consistent README formatting, clean code examples, visual demos
  3. **Performance focus**: Table's Unicode/CJK handling, SwiftUI-For-Web's benchmark data
- Portfolio site built with own framework = meta-signal of framework thinking

## Dependencies Between Phases

```
Phase 1 (Cleanup + Profile) → Phase 2 (Repo READMEs) → Phase 3 (Portfolio Site) → Phase 4 (Polish)
                                                              ↑
                                                    Phase 2 provides repo descriptions
                                                    used in portfolio project cards
```

- Phase 1 must complete first (clean profile is foundation)
- Phase 2 and Phase 3 can partially overlap (portfolio can start while READMEs are in progress)
- Phase 4 is a final cross-cutting quality pass

## Risk Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| SwiftUI-For-Web gaps for portfolio layout | Portfolio site looks incomplete | Use existing Examples/ (Netflix, Airbnb) as reference; library has 84 components which should be sufficient |
| XRay/Slippery are 3+ years stale | Recruiters may see abandoned projects | Add "Stable" badge and note in README; emphasize they're complete/stable, not abandoned |
| SwiftUI-for-Terminal has zero documentation | Critical pinned repo looks empty | Prioritize this README — it's the most work but highest impact (brand new, framework-level project) |
| Candidate must handle all commits | Slower iteration | Prepare all content files; candidate can commit in batches |

## Complexity Tracking

No constitution violations to track — no constitution file exists.
