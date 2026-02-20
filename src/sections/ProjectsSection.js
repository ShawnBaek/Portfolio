import { VStack, ForEach, Font, Color } from '../../lib/swiftui-for-web/index.js';
import { SectionHeader } from '../components/SectionHeader.js';
import { ProjectCard } from '../components/ProjectCard.js';
import { projects } from '../data/content.js';

export const ProjectsSection = () =>
  VStack({ alignment: 'leading', spacing: 16 },
    SectionHeader('Open Source'),
    VStack({ spacing: 12 },
      ForEach(projects, { id: 'id' }, project =>
        ProjectCard(project)
      )
    )
  )
  .padding({ top: 40, bottom: 40 });
