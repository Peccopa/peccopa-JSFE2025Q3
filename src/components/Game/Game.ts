import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './game.module.scss';
import Button from '../Button/Button';

export default class Game extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.game,
      ...props,
    });

    this.render();
  }

  render() {
    this.setChildren([new Button({ parent: this })]);
    return this;
  }
}
