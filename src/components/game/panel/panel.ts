import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/baseComponent';
import styles from './panel.module.scss';
import Button from '../../button/button';
import Hint from './hint/hint';
import Switch from './switch/switch';

export default class Panel extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      id: 'panel',
      classes: styles.panel,
      ...props,
    });

    this.render();
  }

  render() {
    this.setChildren([
      new Button({ parent: this, id: 'logout-button' }),
      new Button({ parent: this, id: 'check-button' }),
      new Button({ parent: this, id: 'continue-button' }),
      new Button({ parent: this, id: 'auto-complete' }),
      new Switch({ parent: this }),
      new Hint({ parent: this }),
    ]);
  }
}
