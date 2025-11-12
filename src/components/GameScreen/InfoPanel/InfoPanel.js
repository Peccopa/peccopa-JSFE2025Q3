import BaseComponent from '@/core/BaseComponent';
import styles from './InfoPanel.module';
import Mode from './Mode/Mode';
import Points from './Score/Score';
import Timer from './Timer/Timer';

export default class InfoPanel extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.panel],
      parent,
    });

    this.render();
  }

  render() {
    this.setChildren([
      new Mode({ parent: this }),
      new Points({ parent: this }),
      new Timer({ parent: this }),
    ]);
  }
}
