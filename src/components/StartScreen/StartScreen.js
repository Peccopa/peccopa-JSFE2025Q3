import BaseComponent from '@/core/BaseComponent';
import Title from '../Title/Title';
import styles from './StartScreen.module';

export default class startScreen extends BaseComponent {
  constructor(props) {
    super({
      ...props,
      element: 'div',
      classes: [styles.screen],
    });

    this.setChildren(this.render());
  }

  render() {
    return [this.renderTitle(), this.renderMenu()];
  }

  renderTitle() {
    const container = new BaseComponent({
      parent: this,
      element: 'div',
      classes: styles.container,
    });

    const title = new Title({
      element: 'h1',
      content: `Pair 'em Up`,
      parent: container,
    });

    const link = new BaseComponent({
      element: 'a',
      href: 'https://github.com/Peccopa',
      attributes: { target: '_blanlk' },
      content: 'by Peccopa',
      parent: container,
    });

    return container.setChildren([title, link]);
  }

  renderMenu() {
    const container = new BaseComponent({
      parent: this,
      element: 'div',
      classes: styles.container,
    });

    const start = new Title({
      element: 'h2',
      content: `NEW GAME`,
      parent: container,
      listeners: { click: () => console.log(this) },
    });

    const resume = new Title({
      element: 'h2',
      content: `CONTINUE`,
      parent: container,
      listeners: { click: () => console.log(this) },
    });

    const settings = new Title({
      element: 'h2',
      content: `SETTINGS`,
      parent: container,
      listeners: { click: () => console.log(this) },
    });

    const results = new Title({
      element: 'h2',
      content: `RESULTS`,
      parent: container,
      listeners: { click: () => console.log(this) },
    });

    const mode = new Title({
      element: 'h2',
      content: `CLASSIC`,
      parent: container,
      listeners: { click: () => console.log(this) },
    });

    return container.setChildren([start, resume, mode, settings, results]);
  }
}
