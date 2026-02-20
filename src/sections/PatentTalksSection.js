import { VStack, HStack, Text, Button, Spacer, Font, Color } from '../../lib/swiftui-for-web/index.js';
import { SectionHeader } from '../components/SectionHeader.js';
import { patent, talks } from '../data/content.js';

const PatentEntry = () =>
  VStack({ alignment: 'leading', spacing: 8 },
    Text('Patent')
      .font(Font.headline)
      .bold(),
    HStack({ spacing: 4 },
      Text(patent.id)
        .font(Font.subheadline)
        .foregroundColor(Color.hex('#0071E3')),
      Text(`\u2014 ${patent.role}`)
        .font(Font.subheadline)
        .foregroundColor(Color.secondary)
    ),
    Text(patent.title)
      .font(Font.footnote)
      .foregroundColor(Color.secondary),
    Button('View Patent', () => {
      window.open(patent.url, '_blank');
    })
      .font(Font.caption)
      .foregroundColor(Color.hex('#0071E3'))
  )
  .padding(20)
  .background(Color.secondarySystemBackground)
  .cornerRadius(12);

const TalkEntry = (talk) =>
  VStack({ alignment: 'leading', spacing: 6 },
    Text(talk.title)
      .font(Font.headline)
      .bold(),
    Text(`${talk.event} \u2014 ${talk.topic}`)
      .font(Font.subheadline)
      .foregroundColor(Color.secondary),
    talk.url
      ? Button('View Slides', () => {
          window.open(talk.url, '_blank');
        })
          .font(Font.caption)
          .foregroundColor(Color.hex('#0071E3'))
      : Text('')
  )
  .padding(20)
  .background(Color.secondarySystemBackground)
  .cornerRadius(12);

export const PatentTalksSection = () =>
  VStack({ alignment: 'leading', spacing: 16 },
    SectionHeader('Patent & Talks'),
    PatentEntry(),
    ...talks.map(talk => TalkEntry(talk))
  )
  .padding({ top: 40, bottom: 40 });
