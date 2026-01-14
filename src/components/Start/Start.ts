import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './start.module.scss';
import Title from '../title/title';
import Rules from '../rules/rules';
import Greening from '../greeting/greening';
import Button from '../button/button';

export default class Start extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.start,
      ...props,
    });

    this.render();
  }

  render() {
    this.setChildren([
      new Title({ parent: this }),
      new Greening({ parent: this }),
      new Rules({ parent: this }),
      new Button({ parent: this }),
    ]);
  }
}
