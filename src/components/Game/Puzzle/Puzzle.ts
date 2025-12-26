import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/BaseComponent';
import styles from './puzzle.module.scss';
import appStore from '../../../services/appStore';
import type { Signal, State } from '../../../types/store';
import Word from '../Word/Word';

export default class Puzzle extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      id: 'puzzle',
      classes: styles.puzzle,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.createWord(state, signal)]);

    this.render();
  }

  render() {
    return this;
  }

  createWord(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_ON_SOURCE_WORD') {
      const word = new Word({ parent: this, content: signal.payload });
      this.setChildren([word]);
    }
  }
}
