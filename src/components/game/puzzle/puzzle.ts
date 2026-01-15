import { GAME_CONSTANTS } from '@/constants/constants';
import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/baseComponent';
import styles from './puzzle.module.scss';
import Row from '../row/row';

export default class Puzzle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      id: 'puzzle',
      classes: styles.puzzle,
      ...props,
    });

    this.render();
  }

  render() {
    this.showPuzzle();
  }

  showPuzzle() {
    const rows = Array.from(
      { length: GAME_CONSTANTS.MAX_ROWS },
      (_, i) => new Row({ parent: this, id: String(i + 1) }),
    );
    this.setChildren(rows);
  }
}
