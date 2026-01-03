import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/BaseComponent';
import styles from './puzzle.module.scss';
import Row from '../Row/Row';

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

  async render() {
    this.showPuzzle();
  }

  showPuzzle() {
    this.setChildren([
      new Row({ parent: this, id: '1' }),
      new Row({ parent: this, id: '2' }),
      new Row({ parent: this, id: '3' }),
      new Row({ parent: this, id: '4' }),
      new Row({ parent: this, id: '5' }),
      new Row({ parent: this, id: '6' }),
      new Row({ parent: this, id: '7' }),
      new Row({ parent: this, id: '8' }),
      new Row({ parent: this, id: '9' }),
      new Row({ parent: this, id: '10' }),
    ]);
  }
}

// this.element.style.backgroundImage = `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)),url('${url}')`;
