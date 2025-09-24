import Component from '@/components/Component';
import {
  hero_bar,
  hero_bar_promo,
  hero_bar_line,
  hero_bar_year,
} from '@/styles.modules';

export const heroBar = new Component({
  element: 'div',
  classes: [hero_bar],
  children: [
    new Component({
      element: 'p',
      classes: [hero_bar_promo],
      content: 'Best Photographer by MAX',
    }),
    new Component({
      element: 'span',
      classes: [hero_bar_line],
    }),
    new Component({
      element: 'p',
      classes: [hero_bar_year],
      content: '2025',
    }),
  ],
});
