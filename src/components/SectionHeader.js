import { Text, VStack, Divider, Font, Color } from '../../lib/swiftui-for-web/index.js';

export const SectionHeader = (title) =>
  VStack({ alignment: 'leading', spacing: 12 },
    Text(title)
      .font(Font.title)
      .bold()
      .foregroundColor(Color.primary),
    Divider()
  )
  .padding({ bottom: 24 });
