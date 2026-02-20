import { VStack, HStack, Text, Button, Spacer, Font, Color } from '../../lib/swiftui-for-web/index.js';
import { hero } from '../data/content.js';

export const HeroSection = () =>
  VStack({ spacing: 16 },
    Text(hero.name)
      .font(Font.largeTitle)
      .bold(),
    Text(hero.title)
      .font(Font.title2)
      .foregroundColor(Color.secondary),
    Text(hero.summary)
      .font(Font.body)
      .foregroundColor(Color.secondary)
      .multilineTextAlignment('center')
      .frame({ maxWidth: 680 }),
    Spacer({ minLength: 8 }),
    HStack({ spacing: 16 },
      Button('GitHub', () => {
        window.open(hero.links.github, '_blank');
      }).foregroundColor(Color.hex('#0071E3')),
      Button('LinkedIn', () => {
        window.open(hero.links.linkedin, '_blank');
      }).foregroundColor(Color.hex('#0071E3')),
      Button('Blog', () => {
        window.open(hero.links.blog, '_blank');
      }).foregroundColor(Color.hex('#0071E3')),
      Button('Email', () => {
        window.location.href = hero.links.email;
      }).foregroundColor(Color.hex('#0071E3'))
    )
  )
  .padding({ top: 80, bottom: 60 });
