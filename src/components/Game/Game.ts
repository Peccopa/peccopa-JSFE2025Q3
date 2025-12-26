import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './game.module.scss';
import Button from '../Button/Button';
import Puzzle from './Puzzle/Puzzle';
import Source from './Source/Source';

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
    this.setChildren([
      new Button({ parent: this }),
      new Puzzle({ parent: this }),
      new Source({ parent: this }),
    ]);
    return this;
  }
}
