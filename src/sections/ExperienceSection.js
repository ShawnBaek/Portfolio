import { VStack, ForEach, Font, Color } from '../../lib/swiftui-for-web/index.js';
import { SectionHeader } from '../components/SectionHeader.js';
import { ExperienceCard } from '../components/ExperienceCard.js';
import { experience } from '../data/content.js';

export const ExperienceSection = () =>
  VStack({ alignment: 'leading', spacing: 16 },
    SectionHeader('Experience'),
    VStack({ spacing: 12 },
      ForEach(experience, { id: 'id' }, entry =>
        ExperienceCard(entry)
      )
    )
  )
  .padding({ top: 40, bottom: 40 });
