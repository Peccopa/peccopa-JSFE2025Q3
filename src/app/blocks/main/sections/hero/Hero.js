import Component from '@/utils/Component';
import * as styles from './hero.modules';

const h1 = new Component({
  element: 'h1',
  classes: [styles.h1],
  content: 'Alexa Rise',
});

const p = new Component({
  element: 'p',
  classes: [styles.p],
  content:
    'Save sincere emotions, romantic feelings and happy moments of life together with professional photographer Alexa Rise',
});

const button = new Component({
  element: 'button',
  classes: [styles.button],
  content: 'Hire me',
});

const content = new Component({
  element: 'div',
  classes: [styles.content],
  children: [h1, p, button],
});

const container = new Component({
  element: 'div',
  classes: [styles.container],
  children: [content],
});

export default class Hero extends Component {
  constructor(
    props = {
      element: 'section',
      classes: [styles.section],
      children: [container],
    }
  ) {
    super(props);
  }
}
