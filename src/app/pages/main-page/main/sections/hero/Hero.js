import Component from '@/components/Component';
import { heroBar } from './blocks/hero-bar';
import { heroMain } from './blocks/hero-main';
import { heroPhoto } from './blocks/hero-photo';
import { heroVera } from './blocks/hero-vera';

import { hero, hero_container, hero_content } from '@/styles.modules';

export default class Hero extends Component {
  constructor(
    props = {
      id: 'hero',
      element: 'section',
      classes: [hero],
      children: [
        new Component({
          element: 'div',
          classes: [hero_container],
          children: [
            heroBar,
            new Component({
              element: 'div',
              classes: [hero_content],
              children: [heroMain, heroPhoto, heroVera],
            }),
          ],
        }),
      ],
    }
  ) {
    super(props);
  }
}
