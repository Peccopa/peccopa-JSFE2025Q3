import type { SourceProps } from '../../../types/components';
import type { Signal, State } from '../../../types/store';

import BaseComponent from '../../../core/BaseComponent';
import styles from './source.module.scss';
import Word from '../Word/Word';
import shuffleArray from '../../../utils/shuffleArray';
import appStore from '../../../services/appStore';
import getPuzzleWordWidth from '../../../utils/getPuzzleWidth';

export default class Source extends BaseComponent {
  words: string[] | undefined = undefined;

  constructor(props?: SourceProps) {
    super({
      tag: 'div',
      id: 'source',
      classes: styles.source,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.createWord(state, signal)]);
    this.words = props?.words;

    this.render();
  }

  render() {
    this.showSource();
  }

  showSource() {
    if (!this.words) return;
    const words: BaseComponent[] = this.words.map((word) => {
      return new Word({
        parent: this,
        content: word,
        attributes: { style: `width: ${getPuzzleWordWidth(this.words, word)}px` },
      });
    });
    this.setChildren(shuffleArray(words));
  }

  createWord(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_ON_PUZZLE_WORD') {
      const word = new Word({
        parent: this,
        content: signal.payload?.content,
        attributes: { style: `width: ${signal.payload?.width}px` },
      });
      this.setChildren([word]);
    }
  }
}
