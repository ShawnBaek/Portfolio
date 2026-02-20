# Research: Polish GitHub Portfolio for Apple Recruitment

**Branch**: `001-polish-portfolio` | **Date**: 2026-02-18

## R1: SwiftUI-For-Web Library Capabilities

**Decision**: Use SwiftUI-For-Web v1.1.0-beta directly via ES modules (no build step)

**Rationale**: The library is mature enough for a single-page portfolio — 84 components, declarative SwiftUI-like API, reactive state management, animation support. No npm/webpack required — just `<script type="module">` and serve. Already has GitHub Pages deployment workflow.

**Alternatives considered**:
- Publish (Swift static site generator): Rejected — SwiftUI-For-Web is the candidate's own library, stronger meta-signal
- Plain HTML/CSS: Rejected — misses the opportunity to showcase the framework
- React/Next.js: Rejected — off-brand for Apple-focused portfolio

**Key findings**:
- Zero dependencies, ~88KB gzipped
- Components available: VStack, HStack, ZStack, Text, Button, Image, ScrollView, NavigationStack, List, ForEach, Grid, LazyVGrid, all modifiers (.font, .foregroundColor, .padding, .background, .cornerRadius, etc.)
- State management: State, Binding, ObservableObject — full MVVM support
- Animation: withAnimation, AnyTransition (WAAPI-based)
- Gestures: Tap, Drag, LongPress
- Charts: BarMark, LineMark, PointMark, SectorMark (for potential skill visualization)
- Mount pattern: `App(() => ViewTree).mount('#root')`
- Already has GitHub Pages deployment in `.github/workflows/deploy-pages.yml`

## R2: Current State of Pinned Repositories

**Decision**: README work needed varies significantly per repo

| Repository | README State | Last Commit | Topics | Priority |
|---|---|---|---|---|
| Table | Excellent — comprehensive, visual demos, code examples | 2026-01-25 | None | Low (minor polish) |
| XRay | Good but dated — missing install instructions, stale (2022) | 2022-07-30 | None | Medium |
| Slippery | Good but dated — outdated requirements, checked-in Pods | 2022-07-30 | None | Medium |
| DeviceDetector | Good — missing badges, has stale TODO | 2025-11-23 | None | Medium |
| SwiftUI-for-Terminal | **NO README at all** — zero documentation | 2026-02-17 | None | Critical |
| SwiftUI-For-Web | Excellent — extensive, benchmarks, live demos | 2026-02-11 | None | Low (add topics only) |

**Key finding**: None of the 6 repos have any GitHub topics/tags set.

## R3: Profile README Current State

**Decision**: Split current README.md into minimal profile + CV.md

**Current state**:
- shawnbaek/shawnbaek repo contains only README.md (updated today)
- README is a full CV/resume in markdown with HTML alignment
- Contains: professional summary, tech stacks, full work history (Hipvan CTO, 99 Group, LINE, Samsung), education, projects, presentations, patents, Leetcode card
- GitHub bio is minimal: "Email me at shawn@shawnbaek.com"

**Approach**:
1. Move current README.md content to CV.md (preserve as-is)
2. Replace README.md with minimal, Apple-like profile
3. Update GitHub bio to include CTO title and iOS expertise

## R4: GitHub Pages Deployment for Portfolio

**Decision**: Use GitHub Actions workflow for static site deployment

**Rationale**: SwiftUI-For-Web requires no build step — just serve static files. GitHub Pages can serve directly from the repo root or `/docs` folder. A simple GitHub Actions workflow (already exists in SwiftUI-For-Web as reference) can deploy on push.

**Approach**:
- Use `index.html` at repo root importing SwiftUI-For-Web from a CDN path or bundled `src/` directory
- Configure GitHub Pages to serve from the `main` branch root (or `gh-pages` branch)
- The site is pure client-side JavaScript — no SSR needed for a portfolio

## R5: Repository Cleanup via gh CLI

**Decision**: Use `gh repo delete`, `gh repo edit --visibility`, and `gh repo edit --description` commands

**Key commands needed**:
- Delete: `gh repo delete ShawnBaek/<repo> --yes` (16 repos, requires candidate confirmation)
- Make public: `gh repo edit ShawnBaek/SwiftUI-for-Terminal --visibility public`
- Update description: `gh repo edit ShawnBaek/<repo> --description "new description"`
- Add topics: `gh repo edit ShawnBaek/<repo> --add-topic swift --add-topic ios`

**Constraint**: All destructive operations (delete) require explicit candidate confirmation before execution.
