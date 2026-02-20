# Quickstart: Polish GitHub Portfolio

**Branch**: `001-polish-portfolio` | **Date**: 2026-02-18

## Prerequisites

- `gh` CLI authenticated as ShawnBaek (confirmed: repo scope, keyring auth)
- Git configured locally
- Python 3 (for local SwiftUI-For-Web dev server: `python3 -m http.server`)
- Access to ShawnBaek/SwiftUI-For-Web repo (public)
- Access to ShawnBaek/shawnbaek profile repo (public)

## Quick Verification Commands

```bash
# Verify gh auth
gh auth status

# Verify current branch
git branch --show-current  # Should be: 001-polish-portfolio

# Verify SwiftUI-For-Web is accessible
gh repo view ShawnBaek/SwiftUI-For-Web --json name,description

# Verify profile repo is accessible
gh repo view ShawnBaek/shawnbaek --json name,description
```

## Development Workflow

### Portfolio Site Local Development

```bash
# Clone SwiftUI-For-Web for reference
gh repo clone ShawnBaek/SwiftUI-For-Web /tmp/swiftui-for-web-ref

# Start local server in this repo
python3 -m http.server 8000
# Open http://localhost:8000
```

### Portfolio Site Structure (in this repo)

```
Portfolio/
├── index.html              # Main entry point — imports SwiftUI-For-Web
├── src/
│   ├── app.js              # App root — mounts to #root
│   ├── sections/
│   │   ├── HeroSection.js      # Section 1: Bio + name + title
│   │   ├── ProjectsSection.js  # Section 2: 6 pinned repo cards
│   │   ├── ExperienceSection.js # Section 3: Work history timeline
│   │   ├── PatentTalksSection.js # Section 4: Patent + conference talks
│   │   └── ContactSection.js   # Section 5: Contact links
│   ├── components/
│   │   ├── ProjectCard.js      # Reusable project card component
│   │   ├── ExperienceCard.js   # Reusable experience card
│   │   └── SectionHeader.js    # Consistent section header
│   ├── data/
│   │   └── content.js          # All portfolio content as JS data objects
│   └── theme/
│       └── theme.js            # Color palette, fonts, spacing constants
├── lib/
│   └── swiftui-for-web/        # SwiftUI-For-Web library (vendored or CDN)
├── assets/
│   └── images/                 # Profile photo, project screenshots
├── .github/
│   └── workflows/
│       └── deploy-pages.yml    # GitHub Pages deployment
└── specs/                      # Feature specs (existing)
```

### Key Commands for Implementation

```bash
# Update repo description
gh repo edit ShawnBaek/<repo> --description "new description"

# Add topics to repo
gh repo edit ShawnBaek/<repo> --add-topic swift --add-topic ios

# Make repo public
gh repo edit ShawnBaek/SwiftUI-for-Terminal --visibility public

# Delete repo (REQUIRES CONFIRMATION)
gh repo delete ShawnBaek/<repo> --yes

# Update GitHub bio
gh api -X PATCH /user -f bio="CTO & iOS/Swift Engineer | Building frameworks for Apple platforms"
```

## Deployment

```bash
# GitHub Pages is configured to serve from main branch root
# After pushing index.html + assets, the site will be live at:
# https://shawnbaek.github.io/Portfolio/
```

## Constraint Reminders

- **NO auto-commits** — all git operations handled manually by candidate
- **NO repo deletions without explicit candidate confirmation**
- Focus on documentation and presentation — no code rewrites in existing repos
