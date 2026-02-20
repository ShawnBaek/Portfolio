# Feature Specification: Polish GitHub Portfolio for Apple Recruitment

**Feature Branch**: `001-polish-portfolio`
**Created**: 2026-02-18
**Status**: Draft
**Input**: User description: "Polish GitHub projects and profile to attract Apple recruiters and engineering managers"

## Clarifications

### Session 2026-02-18

- Q: What type of Apple role is being targeted? → A: Senior/Staff iOS Engineer and Engineering Manager roles, with CTO title kept prominent in profile description
- Q: What technology for the portfolio site? → A: SwiftUI-For-Web (candidate's own library, github.com/ShawnBaek/SwiftUI-For-Web) deployed on GitHub Pages. No auto-commits — all git operations handled manually by candidate.
- Q: Which repositories to pin? → A: 6 pinned repos: Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web (MasonryLayout swapped out for SwiftUI-for-Terminal)
- Q: Repo cleanup additions? → A: Delete iOS-Architecture-VIPER (private). Make SwiftUI-for-Terminal public and pin it (replacing MasonryLayout)
- Q: What style for the profile README? → A: Minimal & polished (Apple-like aesthetic). Current comprehensive profile content preserved and moved to a separate CV file in the GitHub profile repo, linked from the README for recruiters who want detail.
- Q: What structure for the portfolio site? → A: Single-page layout with 5 sections: Hero bio, Open Source Projects, Professional Experience (CTO + key roles), Patent & Talks, Contact

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Apple Recruiter Discovers Profile (Priority: P1)

An Apple recruiter or engineering manager searches GitHub for experienced Senior/Staff iOS Engineers or Engineering Managers. They find a link to the profile from LinkedIn, a conference, or a referral. Within 30 seconds of landing on the profile, they should understand: (1) this person is a CTO and senior iOS/Swift expert with deep Apple platform knowledge, (2) they have production-grade open source work across 6 polished repositories, and (3) they have leadership experience scaling engineering teams.

**Why this priority**: First impressions determine whether a recruiter spends more time or moves on. The profile page is the landing page — it must immediately communicate Apple-relevant expertise and CTO-level seniority.

**Independent Test**: Can be tested by having someone unfamiliar with the candidate visit the profile and within 30 seconds describe the candidate's expertise, seniority level, and relevance to Apple Senior/Staff Engineer or Engineering Manager roles.

**Acceptance Scenarios**:

1. **Given** a recruiter lands on github.com/shawnbaek, **When** they read the minimal profile README, **Then** they can identify the candidate as a CTO and senior iOS/Swift engineer with 10+ years of Apple platform experience and leadership background
2. **Given** a recruiter views the profile, **When** they scan the 6 pinned repositories (Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web), **Then** they see polished projects demonstrating Swift expertise, framework-level thinking, and attention to detail
3. **Given** a recruiter views the profile README, **When** they want more detail, **Then** they find a link to a comprehensive CV file with full professional history
4. **Given** a recruiter views the profile, **When** they look at the profile README, **Then** they see a clean, Apple-like presentation with professional summary, key achievements (CTO, patent, conference talks, team scaling), and clear contact information

---

### User Story 2 - Recruiter Evaluates Code Quality via Pinned Repos (Priority: P2)

After the initial impression, the recruiter or engineering manager clicks into 1-2 of the 6 pinned repositories to evaluate code quality, documentation standards, and engineering maturity. Each pinned repository should demonstrate production-quality README documentation, clear architecture, and Swift best practices that align with Apple's engineering standards.

**Why this priority**: Code quality evaluation is the second gate in technical recruitment. Well-documented repos with clean architecture signal the candidate can contribute to Apple's engineering culture.

**Independent Test**: Can be tested by having a senior iOS engineer review each pinned repo's README and code structure, rating it on documentation completeness, code organization, and Swift idiom usage.

**Acceptance Scenarios**:

1. **Given** a recruiter opens any of the 6 pinned repositories, **When** they read the README, **Then** they find a professional overview with: project purpose, visual demo (screenshot/GIF), installation instructions, usage examples, and architecture highlights
2. **Given** an engineering manager reviews the code, **When** they browse the source files, **Then** they see clean Swift code following Apple's API design guidelines, proper use of Swift concurrency/protocols, and meaningful commit history
3. **Given** a recruiter checks repository activity, **When** they view commit history and issues, **Then** they see evidence of maintained, active projects (not abandoned experiments)

---

### User Story 3 - Portfolio Site Reinforces Professional Narrative (Priority: P3)

The portfolio repository (this repo) serves as a single-page personal website built with the candidate's own SwiftUI-For-Web library, deployed on GitHub Pages. It ties together open source work, professional experience as CTO, patent, conference talks, and technical expertise. The site itself serves as a meta-demonstration of framework-level thinking — the candidate built the framework that powers the portfolio.

**Why this priority**: A portfolio site provides depth and context that a GitHub profile alone cannot. Using the candidate's own SwiftUI-For-Web library as the foundation is a powerful signal of framework engineering capability.

**Independent Test**: Can be tested by visiting the deployed portfolio site and verifying it loads correctly, presents all 5 sections, and links back to key GitHub repos and professional achievements.

**Acceptance Scenarios**:

1. **Given** a visitor opens the portfolio site, **When** the page loads, **Then** they see a clean, single-page site with 5 sections: Hero bio, Open Source Projects, Professional Experience, Patent & Talks, Contact
2. **Given** a visitor browses the Open Source Projects section, **When** they review the project cards, **Then** they see curated descriptions of the 6 pinned repositories with links to GitHub repos
3. **Given** a visitor views the Professional Experience section, **When** they read the content, **Then** they find CTO role at Hipvan, key leadership achievements (scaling team 8→17), and previous roles at 99 Group, LINE Financial Plus, Samsung Electronics
4. **Given** a visitor views the Patent & Talks section, **When** they read the content, **Then** they find the patent (EP3306546A4) and conference speaking experience (letswift 2019, LINE Fintech)
5. **Given** a visitor views the page source or footer, **When** they check how the site was built, **Then** they discover it was built with SwiftUI-For-Web — the candidate's own framework

---

### User Story 4 - Profile Demonstrates Apple-Aligned Values (Priority: P4)

The overall GitHub presence communicates values that Apple specifically looks for: attention to detail, user experience focus, privacy consciousness, performance optimization, and framework-level thinking. This is conveyed through project choices, documentation quality, code patterns, and the meta-signal of building a portfolio with a self-authored SwiftUI-inspired web framework.

**Why this priority**: Apple's hiring bar emphasizes cultural and values alignment beyond pure technical skill. Demonstrating these values organically through project work creates differentiation from other Senior/Staff candidates.

**Independent Test**: Can be tested by reviewing the complete GitHub presence and identifying at least 3 distinct demonstrations of Apple-aligned values (detail orientation, UX focus, performance, framework thinking).

**Acceptance Scenarios**:

1. **Given** a reviewer examines the repos, **When** they look at project descriptions and READMEs, **Then** they find explicit mentions of performance metrics, user experience considerations, and attention to API design
2. **Given** a reviewer checks code quality, **When** they review Swift code across repos, **Then** they find consistent use of Swift best practices, proper documentation comments, and thoughtful API surface design

---

### Edge Cases

- What happens if a recruiter only has 10 seconds (mobile, quick scan)? The minimal profile bio, CTO title, and pinned repo titles alone must convey seniority and Apple relevance.
- How does the profile appear to non-technical recruiters vs. engineering managers? Both audiences need clear signals — recruiters need keywords and credentials (CTO, patent); engineers need code quality evidence.
- What if repositories have low star counts? Quality of documentation and code matters more than vanity metrics — ensure this is communicated through project maturity.
- What if the portfolio site is viewed on mobile? The single-page layout must be responsive and fast-loading.
- What happens when a visitor has no context about the candidate? The profile, CV file, and portfolio must be self-contained — no prior knowledge required.
- What if a recruiter clicks the "Repositories" tab and sees 50+ repos? Forked/irrelevant repos must be cleaned up so the Repositories tab reinforces (not undercuts) the polished pinned repos impression.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Profile MUST have a minimal, polished GitHub profile README (shawnbaek/shawnbaek repo) in Apple-like aesthetic style, featuring: CTO title, professional one-liner summary, curated skill highlights, key achievements, and links to portfolio site and CV file
- **FR-002**: Profile MUST have exactly 6 pinned repositories: Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web
- **FR-003**: Each of the 6 pinned repositories MUST have a professional README with: project description, visual demo (screenshot or GIF), installation/usage instructions, usage examples, and architecture highlights
- **FR-004**: Portfolio repository MUST produce a single-page website built with SwiftUI-For-Web (candidate's own library), deployed on GitHub Pages, with 5 sections: Hero bio, Open Source Projects, Professional Experience, Patent & Talks, Contact
- **FR-005**: Portfolio site MUST be responsive and load within acceptable timeframes on both desktop and mobile devices
- **FR-006**: Profile MUST clearly surface Apple-relevant skills: Swift, SwiftUI, UIKit, Core Animation, Core ML, Vision Framework, performance optimization
- **FR-007**: All public repository descriptions MUST be concise, professional, and clearly communicate the project's value proposition (replace vague descriptions like "blog" or "Bookmarks")
- **FR-008**: Profile MUST include links to: portfolio site, CV file, LinkedIn, and relevant professional profiles
- **FR-009**: Each pinned repository MUST have appropriate topics/tags for discoverability (swift, ios, swiftui, uikit, developer-tools, etc.)
- **FR-010**: Portfolio site MUST include a Patent & Talks section highlighting the patent (EP3306546A4) and conference speaking experience (letswift 2019, LINE Fintech)
- **FR-011**: Profile README repo MUST contain a separate CV file (e.g., CV.md) with the comprehensive professional history, preserving detailed content from the current profile for recruiters who want depth
- **FR-012**: Portfolio site MUST credit SwiftUI-For-Web as its framework (e.g., in footer or "Built with" note) to signal the candidate's framework-building capability
- **FR-013**: The following 16 repositories MUST be deleted (requires candidate confirmation before execution): google-examples-swift (public fork), StreamingKit (public fork), iOS-Architecture-VIPER (private), polish (private), ai-engineering-workflows (private), TeamPulseSwift (private), PerformanceMetrics (private), travelcrumb-openapi (private), itoa (private), cert (private), travelcrumbs-android (private), CoreData-ObjC-Book (private), OpenExchangeRates (private), CUIKit (private), swift-tutorials (private), bootstrap-webpack-starter (private). All remaining non-pinned repos are kept as-is
- **FR-014**: SwiftUI-for-Terminal MUST be made public and pinned (replacing MasonryLayout in the pinned selection)

### Key Entities

- **Profile README**: The shawnbaek/shawnbaek repository that renders as the profile landing page — minimal, Apple-like aesthetic with CTO title, key highlights, and links to CV file and portfolio
- **CV File**: A comprehensive markdown file (CV.md) in the profile README repo containing full professional history, detailed skills, and complete career narrative
- **Pinned Repositories**: 6 curated repos (Table, XRay, Slippery, DeviceDetector, SwiftUI-for-Terminal, SwiftUI-For-Web) showcasing breadth and depth of Apple platform expertise
- **Portfolio Site**: A single-page website built with SwiftUI-For-Web, deployed on GitHub Pages, with 5 sections: Hero bio, Open Source Projects, Professional Experience, Patent & Talks, Contact
- **Repository READMEs**: Individual project documentation for each of the 6 pinned repos, each following a consistent professional template

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can identify the candidate's CTO title, seniority level, and primary expertise within 30 seconds of viewing the profile
- **SC-002**: All 6 pinned repositories have complete, professional READMEs with visual demos and clear documentation
- **SC-003**: Portfolio site loads and renders correctly as a single-page layout on desktop and mobile devices
- **SC-004**: Profile README presents a minimal, polished format with CTO title, professional summary, technical skills, notable achievements (patent + talks), and links to CV file and portfolio
- **SC-005**: All public repository descriptions are updated to be professional and descriptive (no placeholder descriptions)
- **SC-006**: At least 3 Apple-aligned values (attention to detail, performance focus, framework thinking, UX quality) are demonstrable through the repos and documentation
- **SC-007**: Portfolio site is deployed on GitHub Pages and accessible via a public URL linked from the GitHub profile
- **SC-008**: CV file is accessible from the profile README and contains comprehensive professional history
- **SC-009**: 16 confirmed repositories are deleted (pending candidate approval before execution)
- **SC-010**: SwiftUI-for-Terminal is public and pinned on the profile

## Assumptions

- The candidate's existing repositories (Table, Slippery, DeviceDetector, XRay, SwiftUI-for-Terminal, SwiftUI-For-Web) contain quality code worth showcasing — they primarily need documentation and presentation improvements
- The portfolio site will be built with SwiftUI-For-Web and deployed using GitHub Pages (free, integrated with GitHub, no external hosting needed)
- The shawnbaek/shawnbaek profile README repo already exists and can be updated directly
- Repositories that are forks, experiments, or low-relevance (bookmark, blog, StreamingKit fork) will not be pinned but may have descriptions cleaned up
- The target audience understands technical terminology — no need to explain what Swift or UIKit are, but the narrative should be accessible to both recruiters and engineers
- All git commits are handled manually by the candidate — no automated commits
- The target roles are Senior/Staff iOS Engineer and Engineering Manager at Apple

## Scope Boundaries

**In Scope**:
- GitHub profile README creation/update (minimal, polished style)
- CV file creation in profile repo
- 6 pinned repository selection and README overhaul
- Portfolio website (single-page, SwiftUI-For-Web) design and deployment
- Repository description cleanup across all public repos
- Repository topic/tag optimization
- Forked/irrelevant repository cleanup (delete, archive, or make private)

**Out of Scope**:
- Creating new open source projects from scratch
- Rewriting existing repository code (only documentation and presentation)
- LinkedIn profile optimization (separate effort)
- Paid hosting or custom domain setup (use GitHub Pages)
- SEO optimization beyond basic meta tags
- Blog content creation
- Automated git commits (all commits handled manually by candidate)
