import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/BaseComponent';
import styles from './panel.module.scss';
import Button from '../../Button/Button';
import Hint from './Hint/Hint';
import Switch from './Switch/Switch';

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
