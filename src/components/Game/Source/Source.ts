import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/BaseComponent';
import styles from './source.module.scss';
import BASE_URL from '../../../constants/constants';
import appStore from '../../../services/appStore';
import sendRequest from '../../../utils/sendRequest';
import type { Collection, Round, Step } from '../../../types/collection';
import Word from '../Word/Word';
import shuffleArray from '../../../utils/shuffleArray';
// import type { Signal, State } from '../../../types/store';

export default class Source extends BaseComponent {
  collection: Collection | undefined = undefined;

  round: Round | undefined = undefined;

  step: Step | undefined = undefined;

  words: string[] | undefined = undefined;

  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      id: 'source',
      classes: styles.source,
      ...props,
    });

    // this.subscriptions = appStore.subscribe([(state, signal) => this.createWord(state, signal)]);

    this.render();
  }

  async render() {
    if (!this.collection) await this.getCollection();

    this.getRound();
    this.getStep();
    this.getWords();

    this.showSource();
  }

  async getCollection() {
    const { level } = appStore.getState();
    const url = `${BASE_URL}data/wordCollectionLevel${level}.json`;
    this.collection = await sendRequest(url);
    console.log(this.collection);
  }

  getRound() {
    const { round } = appStore.getState();
    this.round = structuredClone(this.collection?.rounds[round - 1]);
  }

  getStep() {
    const { step } = appStore.getState();
    this.step = structuredClone(this.round?.words[step - 1]);
  }

  getWords() {
    this.words = this.step?.textExample.split(' ');
  }

  // createWord(_state: State, signal: Signal) {
  //   if (signal.action === 'CLICK_ON_PUZZLE_WORD') {
  //     const word = new Word({ parent: this, content: signal.payload });
  //     this.setChildren([word]);
  //   }
  // }

  showSource() {
    if (!this.words) return;
    const words: BaseComponent[] = this.words.map((word) => {
      return new Word({
        parent: this,
        content: word,
      });
    });
    this.setChildren(shuffleArray(words));
  }
}
