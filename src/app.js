import { App, VStack, ScrollView } from '../lib/swiftui-for-web/index.js';
import { HeroSection } from './sections/HeroSection.js';
import { ProjectsSection } from './sections/ProjectsSection.js';
import { ExperienceSection } from './sections/ExperienceSection.js';
import { PatentTalksSection } from './sections/PatentTalksSection.js';
import { ContactSection } from './sections/ContactSection.js';

const ContentView = () =>
  ScrollView(
    VStack({ spacing: 0 },
      HeroSection(),
      ProjectsSection(),
      ExperienceSection(),
      PatentTalksSection(),
      ContactSection()
    )
    .frame({ maxWidth: 960 })
    .padding({ left: 20, right: 20 })
  );

App(ContentView).mount('#root');
