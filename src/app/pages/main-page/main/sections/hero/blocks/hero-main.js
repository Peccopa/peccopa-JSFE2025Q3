import Component from '@/components/Component';
import Counter from '@/components/counter/Counter';
import Scroll from '@/components/scroll/Scroll';
import Title from '@/components/title/Title';
import {
  hero_main,
  hero_main_content,
  hero_main_counters,
} from '@/styles.modules';

export const heroMain = new Component({
  element: 'div',
  classes: [hero_main],
  children: [
    new Component({
      element: 'div',
      classes: [hero_main_content],
      children: [
        new Component({
          element: 'div',
          classes: [hero_main_counters],
          children: [
            new Counter('+', '487', 'Photo sessions'),
            new Counter('+', '356', 'Satisfied clients'),
          ],
        }),
        new Title('h1', 'Professional photographer'),
        new Title('h3', 'Capture the Moment. Tell Your Story.'),
      ],
    }),
    new Scroll('click', () => window.scrollTo(0, document.body.scrollHeight)),
  ],
});
