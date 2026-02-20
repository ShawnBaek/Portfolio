import { VStack, HStack, Text, Button, Spacer, Font, Color } from '../../lib/swiftui-for-web/index.js';

export const ProjectCard = (project) =>
  VStack({ alignment: 'leading', spacing: 8 },
    HStack({ spacing: 8 },
      Text(project.name)
        .font(Font.headline)
        .bold(),
      Spacer(),
      Text(project.language)
        .font(Font.caption)
        .foregroundColor(project.language === 'Swift' ? Color.hex('#F05138') : Color.hex('#F7DF1E'))
        .bold()
    ),
    Text(project.description)
      .font(Font.subheadline)
      .foregroundColor(Color.secondary)
      .lineLimit(3),
    Spacer({ minLength: 4 }),
    Button('View on GitHub', () => {
      window.open(project.url, '_blank');
    })
      .font(Font.caption)
      .foregroundColor(Color.hex('#0071E3'))
  )
  .padding(20)
  .background(Color.secondarySystemBackground)
  .cornerRadius(12);
