import Component from '@/components/Component';
import Title from '@/components/title/Title';
import card_1 from './1.webp';
import card_2 from './2.webp';
import card_3 from './3.webp';
import { about_card, about_photo, about_text } from '@/styles.modules';

export const cards = [
  new Component({
    element: 'div',
    classes: [about_card],
    children: [
      new Component({
        element: 'img',
        classes: [about_photo],
        alt: 'photographer',
        src: card_1,
      }),
      new Title('h2', 'about me', 'dark'),
      new Component({
        element: 'p',
        content:
          'Hi! I’m Vera, a photographer with 5 years of experience. For me, photography is more than just an image. It’s a way to feel the moment, capture the atmosphere, and freeze time. I work with people, stories, and emotions.',
        classes: [about_text],
      }),
    ],
  }),
  new Component({
    element: 'div',
    classes: [about_card],
    children: [
      new Component({
        element: 'p',
        content:
          'I shoot all across Europe. I love natural light, genuine emotions, and beautiful details. Each shot is a small piece of art. My goal is to create timeless images that tell your unique story.',
        classes: [about_text],
      }),
      new Component({
        element: 'img',
        classes: [about_photo],
        alt: 'photographer',
        src: card_2,
      }),
    ],
  }),
  new Component({
    element: 'div',
    classes: [about_card],
    children: [
      new Component({
        element: 'img',
        classes: [about_photo],
        alt: 'photographer',
        src: card_3,
      }),
      new Component({
        element: 'p',
        content: 'Seeing with heart. Shooting with soul.',
        classes: [about_text],
      }),
    ],
  }),
];
