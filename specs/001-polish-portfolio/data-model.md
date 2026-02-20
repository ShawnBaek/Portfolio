# Data Model: Polish GitHub Portfolio

**Branch**: `001-polish-portfolio` | **Date**: 2026-02-18

## Entities

This feature is content/documentation-focused rather than data-driven. The "data model" describes the content structures that will be created or modified.

### Profile README (shawnbaek/shawnbaek repo)

**File**: `README.md`
**Style**: Minimal, Apple-like aesthetic

**Content structure**:
- Name + CTO title one-liner
- Professional summary (2-3 sentences max)
- Key skills (curated, not exhaustive)
- Notable achievements (patent, talks, team scaling)
- Links: Portfolio site, CV.md, LinkedIn, email
- No GitHub stats widgets, no emoji grids, no badge walls

### CV File (shawnbaek/shawnbaek repo)

**File**: `CV.md`
**Style**: Comprehensive professional document

**Content structure** (migrated from current README.md):
- Full professional summary
- Complete tech stack listing
- Detailed work history (Hipvan CTO, 99 Group, LINE, Samsung)
- Education (Yonsei M.S., Tech University of Korea B.S.)
- Projects with descriptions
- Presentations (letswift 2019, LINE Fintech)
- Patent (EP3306546A4)
- Contact information

### Repository README Template (for 6 pinned repos)

**Consistent structure per repo**:
- Project name + one-line description
- Visual demo (screenshot or GIF)
- Key features (3-5 bullets)
- Requirements (Swift version, platform, OS version)
- Installation (SPM primary, CocoaPods if applicable)
- Usage examples (2-3 code snippets)
- Architecture overview (brief)
- License
- Contact/author

### Portfolio Site Content Model

**File**: `index.html` + JavaScript modules
**Technology**: SwiftUI-For-Web
**Layout**: Single-page, 5 sections

**Section 1 — Hero Bio**:
- Name: Shawn Baek
- Title: CTO & Senior iOS/Swift Engineer
- One-liner summary
- Profile photo (optional)
- Key links (GitHub, LinkedIn, email)

**Section 2 — Open Source Projects**:
- 6 project cards (one per pinned repo)
- Each card: name, description, language badge, stars count, link
- Repos: Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web

**Section 3 — Professional Experience**:
- Timeline or card layout
- Entries: Hipvan CTO (current), 99 Group Mobile Lead, LINE Senior iOS, Samsung UX Engineer
- Key metrics per role (team scaling, crash-free rate, products launched)

**Section 4 — Patent & Talks**:
- Patent: EP3306546A4 (payment system, 1st inventor)
- Talks: letswift 2019, LINE Fintech Summer 2021
- Brief descriptions for each

**Section 5 — Contact**:
- Email: shawn@shawnbaek.com
- LinkedIn link
- GitHub profile link
- Portfolio site note: "Built with SwiftUI-For-Web"

### Repository Descriptions (gh CLI updates)

**Public repos needing description updates**:

| Repository | Current Description | Proposed Description |
|---|---|---|
| Table | "print table on swift. print(table: [1, 2, 3])" | "Swift library for beautifully formatted table output — supports Unicode, CJK, emoji, and os.Logger" |
| XRay | "Xray is viewDebugging tool for iOS, tvOS, watchOS and macOS" | "Visual debugging tool for Apple platforms — inspect view hierarchies at runtime with color-coded overlays" |
| Slippery | "Slippery that can give various focus effects..." | "Custom UICollectionView layout with scroll-based focus effects — scale, opacity, and center snapping" |
| DeviceDetector | "Detecting Apple devices" | "Swift library for detecting Apple device models — iPhone, iPad, and device group classification" |
| SwiftUI-for-Terminal | "Declarative terminal UI framework with 100% SwiftUI-matching API names, powered by notcurses" | Keep as-is (already excellent) |
| SwiftUI-For-Web | "SwiftUI for Web: Inspired from SwiftUI but For Web" | "SwiftUI's declarative API for the browser — 84 components, zero dependencies, no build step required" |
| blog | "blog" | "Personal technical blog" |
| bookmark | "Bookmarks" | "Curated developer bookmarks and resources" |
| baekar.github.com | Current description | Keep as-is (AR engine) |
| shawnbaek-WPTheme | Current description | Keep as-is (WordPress theme) |
| CV | "Curriculum Vitae" | Keep as-is |
| MasonryLayout | "MasonryLayout Sample Project" | "Pinterest-style masonry layout implementation for UICollectionView" |
| SwiftHeadlessWebKit | Current description | Keep as-is (fork) |

### Repository Topics (gh CLI additions)

| Repository | Topics to Add |
|---|---|
| Table | swift, ios, macos, swift-package-manager, developer-tools, logging, terminal |
| XRay | swift, ios, macos, tvos, watchos, debugging, view-hierarchy, developer-tools |
| Slippery | swift, ios, uicollectionview, uicollectionviewlayout, animation, scroll |
| DeviceDetector | swift, ios, ipad, iphone, device-detection, swift-package-manager |
| SwiftUI-for-Terminal | swift, swiftui, terminal, tui, notcurses, declarative-ui, command-line |
| SwiftUI-For-Web | javascript, swiftui, web-framework, declarative-ui, zero-dependency, no-build-step |
