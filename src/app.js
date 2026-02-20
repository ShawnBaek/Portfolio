import {
  App, VStack, HStack, Text, Button, Spacer, Divider, ForEach,
  Color, Font
} from '../lib/swiftui-for-web/index.js';

// ── Data ──────────────────────────────────────────────────────────────

const projects = [
  { id: 1, name: 'SwiftUI-for-Terminal', desc: 'Declarative terminal UI framework with 100% SwiftUI-matching API names', lang: 'Swift', url: 'https://github.com/ShawnBaek/SwiftUI-for-Terminal' },
  { id: 2, name: 'SwiftUI-For-Web', desc: 'SwiftUI\'s declarative API for the browser \u2014 84 components, zero dependencies', lang: 'JavaScript', url: 'https://github.com/ShawnBaek/SwiftUI-For-Web' },
  { id: 3, name: 'Table', desc: 'Swift library for beautifully formatted table output \u2014 Unicode, CJK, emoji, os.Logger', lang: 'Swift', url: 'https://github.com/ShawnBaek/Table' },
  { id: 4, name: 'XRay', desc: 'Visual debugging tool for Apple platforms \u2014 inspect view hierarchies at runtime', lang: 'Swift', url: 'https://github.com/ShawnBaek/XRay' },
  { id: 5, name: 'Slippery', desc: 'Custom UICollectionView layout with scroll-based focus effects', lang: 'Swift', url: 'https://github.com/ShawnBaek/Slippery' },
  { id: 6, name: 'DeviceDetector', desc: 'Swift library for detecting Apple device models \u2014 iPhone, iPad, groups', lang: 'Swift', url: 'https://github.com/ShawnBaek/DeviceDetector' },
];

const experience = [
  { id: 1, role: 'Chief Technology Officer', company: 'Hipvan \u2014 Singapore', period: '2024 \u2013 Present', detail: 'Scaled team 8\u219217, 99% crash-free, launched 4 products across SG/TW' },
  { id: 2, role: 'Mobile Lead & Senior iOS Engineer', company: '99 Group | 99.co \u2014 Singapore', period: '2021 \u2013 2024', detail: '99.5% crash-free, modularized app to 14 SPM modules, led 5 engineers' },
  { id: 3, role: 'Senior iOS Engineer', company: 'LINE Financial Plus \u2014 Korea', period: '2018 \u2013 2021', detail: '100+ iOS engineers, LINE Pay & Messenger, reduced scrolling hitches 6\u21922' },
  { id: 4, role: 'UX Engineer', company: 'Samsung Electronics \u2014 Korea', period: '2012 \u2013 2018', detail: 'Galaxy preloaded apps, Computer Vision gesture SDK (C++), Smart TV prototypes' },
];

// ── Helpers ────────────────────────────────────────────────────────────

const Link = (label, url) =>
  Button(label, () => window.open(url, '_blank'))
    .foregroundColor(Color.blue);

const SectionTitle = (title) =>
  VStack({ alignment: 'leading', spacing: 8 },
    Text(title)
      .font(Font.title2)
      .bold(),
    Divider()
  )
  .padding({ bottom: 16 });

// ── Sections ──────────────────────────────────────────────────────────

const HeroSection = () =>
  VStack({ spacing: 12 },
    Text('Shawn Baek')
      .font(Font.largeTitle)
      .bold(),
    Text('CTO & Senior iOS/Swift Engineer')
      .font(Font.title3)
      .foregroundColor(Color.secondary),
    Text('Engineering leader with 14+ years building Apple platform products \u2014 from Samsung\'s Galaxy preloaded apps to scaling a 17-person engineering team as CTO.')
      .font(Font.body)
      .foregroundColor(Color.secondary),
    Spacer({ minLength: 8 }),
    HStack({ spacing: 16 },
      Link('GitHub', 'https://github.com/ShawnBaek'),
      Link('LinkedIn', 'https://www.linkedin.com/in/sungwookbaek/'),
      Link('Blog', 'https://shawnbaek.com'),
      Button('Email', () => { window.location.href = 'mailto:shawn@shawnbaek.com'; })
        .foregroundColor(Color.blue)
    )
  )
  .padding({ top: 60, bottom: 40 });

const ProjectsSection = () =>
  VStack({ alignment: 'leading', spacing: 12 },
    SectionTitle('Open Source'),
    ...projects.map(p =>
      VStack({ alignment: 'leading', spacing: 6 },
        HStack({ spacing: 8 },
          Text(p.name).font(Font.headline).bold(),
          Spacer(),
          Text(p.lang)
            .font(Font.caption)
            .foregroundColor(p.lang === 'Swift' ? Color.orange : Color.yellow)
            .bold()
        ),
        Text(p.desc)
          .font(Font.subheadline)
          .foregroundColor(Color.secondary),
        Link('View on GitHub', p.url)
      )
      .padding(16)
      .background(Color.secondarySystemBackground)
      .cornerRadius(10)
    )
  )
  .padding({ top: 20, bottom: 20 });

const ExperienceSection = () =>
  VStack({ alignment: 'leading', spacing: 12 },
    SectionTitle('Experience'),
    ...experience.map(e =>
      VStack({ alignment: 'leading', spacing: 6 },
        HStack(
          Text(e.role).font(Font.headline).bold(),
          Spacer(),
          Text(e.period).font(Font.caption).foregroundColor(Color.secondary)
        ),
        Text(e.company)
          .font(Font.subheadline)
          .foregroundColor(Color.secondary),
        Text(e.detail)
          .font(Font.footnote)
          .foregroundColor(Color.secondary)
      )
      .padding(16)
      .background(Color.secondarySystemBackground)
      .cornerRadius(10)
    )
  )
  .padding({ top: 20, bottom: 20 });

const PatentTalksSection = () =>
  VStack({ alignment: 'leading', spacing: 12 },
    SectionTitle('Patent & Talks'),
    VStack({ alignment: 'leading', spacing: 6 },
      Text('Patent \u2014 1st Inventor').font(Font.headline).bold(),
      Text('EP3306546A4: Payment system for user terminal device').font(Font.subheadline).foregroundColor(Color.secondary),
      Link('View Patent', 'https://patents.google.com/patent/EP3306546A4/en')
    )
    .padding(16)
    .background(Color.secondarySystemBackground)
    .cornerRadius(10),
    VStack({ alignment: 'leading', spacing: 6 },
      Text('Behind the Scene of Delightful Experience').font(Font.headline).bold(),
      Text('letswift 2019 \u2014 Core Animation').font(Font.subheadline).foregroundColor(Color.secondary),
      Link('View Slides', 'https://www.slideshare.net/ssuserfc47fa/behind-scene-of-delightful-experience-letswift-2019')
    )
    .padding(16)
    .background(Color.secondarySystemBackground)
    .cornerRadius(10),
    VStack({ alignment: 'leading', spacing: 6 },
      Text('Integrating Apple Combine Framework').font(Font.headline).bold(),
      Text('LINE Fintech Summer 2021 \u2014 Combine Framework').font(Font.subheadline).foregroundColor(Color.secondary)
    )
    .padding(16)
    .background(Color.secondarySystemBackground)
    .cornerRadius(10)
  )
  .padding({ top: 20, bottom: 20 });

const ContactSection = () =>
  VStack({ spacing: 12 },
    Divider(),
    Spacer({ minLength: 16 }),
    Text('Get in Touch').font(Font.title3).bold(),
    Text('shawn@shawnbaek.com').foregroundColor(Color.blue),
    HStack({ spacing: 16 },
      Link('GitHub', 'https://github.com/ShawnBaek'),
      Link('LinkedIn', 'https://www.linkedin.com/in/sungwookbaek/'),
      Link('Blog', 'https://shawnbaek.com')
    ),
    Spacer({ minLength: 24 }),
    Text('Built with SwiftUI-For-Web')
      .font(Font.caption)
      .foregroundColor(Color.secondary)
      .italic(),
    Spacer({ minLength: 16 })
  )
  .padding({ top: 20, bottom: 20 });

// ── App ───────────────────────────────────────────────────────────────

const ContentView = () =>
  VStack({ spacing: 0 },
    HeroSection(),
    ProjectsSection(),
    ExperienceSection(),
    PatentTalksSection(),
    ContactSection()
  )
  .frame({ maxWidth: 960 })
  .padding({ left: 20, right: 20 });

App(ContentView).mount('#root');
