import Component from '@/components/Component';
import Title from '@/components/title/Title';
import { about_card, about_photo, about_text } from '@/styles.modules';

export const cards = [
  new Component({
    element: 'div',
    classes: [about_card],
    children: [
      new Component({
        element: 'div',
        classes: [about_photo],
        title: 'photographer',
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
        element: 'div',
        classes: [about_photo],
        title: 'photographer',
      }),
    ],
  }),
  new Component({
    element: 'div',
    classes: [about_card],
    children: [
      new Component({
        element: 'div',
        classes: [about_photo],
        title: 'photographer',
      }),
      new Component({
        element: 'p',
        content: 'Seeing with heart. Shooting with soul.',
        classes: [about_text],
      }),
    ],
  }),
];
