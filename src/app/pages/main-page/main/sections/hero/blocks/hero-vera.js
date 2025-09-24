import Component from '@/components/Component';
import vera from './vera.webp';
import { hero_vera, hero_vera_img, hero_vera_text } from '@/styles.modules';

export const heroVera = new Component({
  element: 'div',
  classes: [hero_vera],
  children: [
    new Component({
      element: 'img',
      src: vera,
      alt: 'vera',
      classes: [hero_vera_img],
    }),
    new Component({
      element: 'p',
      content:
        'Hi! I’m Vera, a photographer. For me, photography is more than just an image.',
      classes: [hero_vera_text],
    }),
  ],
});
