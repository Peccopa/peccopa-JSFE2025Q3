import Component from '@/components/Component';
import Hero from './sections/hero/Hero';
import Skills from './sections/skills/Skills';
import Portfolio from './sections/Portfolio';
import Video from './sections/Video';
import Price from './sections/Price';
import Contacts from './sections/Contacts';
import * as styles from './main.modules';

const container = new Component({
  element: 'div',
  classes: [styles.container],
  children: [
    new Hero(),
    new Skills(),
    new Portfolio(),
    new Video(),
    new Price(),
    new Contacts(),
  ],
});

export default class Main extends Component {
  constructor(
    props = {
      element: 'main',
      classes: [styles.main],
      children: [container],
    }
  ) {
    super(props);
  }
}
