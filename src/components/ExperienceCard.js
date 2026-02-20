import { VStack, HStack, Text, Spacer, ForEach, Font, Color } from '../../lib/swiftui-for-web/index.js';

export const ExperienceCard = (entry) =>
  VStack({ alignment: 'leading', spacing: 8 },
    HStack(
      Text(entry.role)
        .font(Font.headline)
        .bold(),
      Spacer(),
      Text(entry.period)
        .font(Font.caption)
        .foregroundColor(Color.secondary)
    ),
    Text(`${entry.company} \u2014 ${entry.location}`)
      .font(Font.subheadline)
      .foregroundColor(Color.secondary),
    VStack({ alignment: 'leading', spacing: 4 },
      ...entry.highlights.map(h =>
        Text(`\u2022 ${h}`)
          .font(Font.footnote)
          .foregroundColor(Color.secondary)
      )
    )
    .padding({ top: 4 })
  )
  .padding(20)
  .background(Color.secondarySystemBackground)
  .cornerRadius(12);
