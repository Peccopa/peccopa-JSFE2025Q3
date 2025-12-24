import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './start.module.scss';
import Title from '../Title/Title';
import Rules from '../Rules/Rules';
import Greening from '../Greeting/Greening';
import Button from '../Button/Button';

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
