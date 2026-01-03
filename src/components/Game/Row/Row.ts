import type { BaseComponentProps } from '../../../types/components';
import type { Signal, State } from '../../../types/store';

import BaseComponent from '../../../core/BaseComponent';
import styles from './row.module.scss';
import Word from '../Word/Word';
import appStore from '../../../services/appStore';

export default class Row extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.row,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.createWord(state, signal)]);

    this.render();
  }

  render() {
    return this;
  }

  createWord(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_ON_SOURCE_WORD' && this.id === String(appStore.getState().row)) {
      const word = new Word({
        parent: this,
        content: signal.payload?.content,
      });
      if (word.element) {
        word.element.style.width = `${signal.payload?.width}px`;
        console.log(word.element);
      }

      this.setChildren([word]);
    }
  }
}
