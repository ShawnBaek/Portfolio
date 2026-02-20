import { VStack, HStack, Text, Button, Spacer, Divider, Font, Color } from '../../lib/swiftui-for-web/index.js';
import { contact } from '../data/content.js';

export const ContactSection = () =>
  VStack({ spacing: 16 },
    Divider(),
    Spacer({ minLength: 20 }),
    Text('Get in Touch')
      .font(Font.title2)
      .bold(),
    Text(contact.email)
      .font(Font.body)
      .foregroundColor(Color.hex('#0071E3')),
    HStack({ spacing: 16 },
      Button('GitHub', () => {
        window.open(contact.github, '_blank');
      }).foregroundColor(Color.hex('#0071E3')),
      Button('LinkedIn', () => {
        window.open(contact.linkedin, '_blank');
      }).foregroundColor(Color.hex('#0071E3')),
      Button('Blog', () => {
        window.open(contact.blog, '_blank');
      }).foregroundColor(Color.hex('#0071E3'))
    ),
    Spacer({ minLength: 32 }),
    Text('Built with SwiftUI-For-Web')
      .font(Font.caption)
      .foregroundColor(Color.secondary)
      .italic(),
    Spacer({ minLength: 16 })
  )
  .padding({ top: 40, bottom: 40 });
