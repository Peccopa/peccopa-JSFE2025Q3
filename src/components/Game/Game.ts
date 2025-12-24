import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './game.module.scss';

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
    return this;
  }
}
