import type { BaseComponentProps } from '../../types/components';
import type { Data, Level, Round, Row } from '../../types/collection';
import BaseComponent from '../../core/BaseComponent';
import styles from './game.module.scss';
import Puzzle from './Puzzle/Puzzle';
import Source from './Source/Source';
import appStore from '../../services/appStore';
import { BASE_URL } from '../../constants/constants';
import sendRequest from '../../utils/sendRequest';
import Panel from './Panel/Panel';
import type { Signal, State } from '../../types/store';
import dispatch from '../../services/dispatcher';
import Word from './Word/Word';
import getPuzzleWordWidth from '../../utils/getPuzzleWidth';

export default class Game extends BaseComponent {
  level: Level | undefined = undefined;

  round: Round | undefined = undefined;

  data: Data | undefined = undefined;

  row: Row | undefined = undefined;

  words: string[] | undefined = undefined;

  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.game,
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state, signal) => this.checkRowWords(state, signal),
      (state, signal) => this.continueButtonClick(state, signal),
      (state, signal) => this.autoCompleteClick(state, signal),
    ]);

    this.render();
  }

  async render() {
    await this.getCollection();

    this.getRound();
    this.getData();
    this.getRow();
    this.getWords();

    this.setChildren([
      new Panel({ parent: this }),
      new Puzzle({ parent: this }),
      new Source({ parent: this, words: this.words ?? [] }),
    ]);

    dispatch({ action: 'GET_ROW', payload: this.row?.textExampleTranslate || '' });
  }

  async getCollection() {
    const { level } = appStore.getState();
    const url = `${BASE_URL}data/wordCollectionLevel${level}.json`;
    this.level = await sendRequest(url);
    console.log(this.level);
  }

  getRound() {
    const { round } = appStore.getState();
    this.round = structuredClone(this.level?.rounds[round - 1]);
  }

  getData() {
    this.data = this.round?.levelData;
  }

  getRow() {
    const { row } = appStore.getState();
    this.row = structuredClone(this.round?.words[row - 1]);
    dispatch({ action: 'GET_ROW', payload: this.row?.textExampleTranslate || '' });
  }

  getWords() {
    this.words = this.row?.textExample.split(' ');
  }

  checkRowWords(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_ON_SOURCE_WORD') {
      queueMicrotask(() => {
        const currentRow = this.findChild('Puzzle')?.children[appStore.getState().row - 1].children;
        const rowContent = currentRow?.map((e) => e.content.toLowerCase()).join('');
        const sourceContent = this.words?.map((e) => e.toLowerCase()).join('');
        if (rowContent === sourceContent) {
          dispatch({ action: 'ROW_EQUAL_SOURCE', payload: { row: appStore.getState().row } });
        }
      });
    }
    if (signal.action === 'CLICK_ON_CHECK_BUTTON') {
      queueMicrotask(() => {
        const rowIndex = appStore.getState().row - 1;
        const currentRow = this.findChild('Puzzle')?.children[rowIndex]?.children;
        const sourceContentArray = this.words?.map((w) => w.toLowerCase());

        if (!currentRow || !sourceContentArray) return;

        currentRow.forEach((wordComponent, index) => {
          const word = wordComponent.content?.toLowerCase();
          const correctWord = sourceContentArray[index];

          wordComponent.removeClasses([styles.match, styles.error]);

          if (word === correctWord) {
            wordComponent.setClasses(styles.match);
            setTimeout(() => {
              wordComponent.removeClasses(styles.match);
            }, 1000);
          } else {
            wordComponent.setClasses(styles.error);
            setTimeout(() => {
              wordComponent.removeClasses(styles.error);
            }, 1000);
          }
        });
      });
    }
  }

  continueButtonClick(_state: State, signal: Signal) {
    if (signal.action !== 'CLICK_ON_CONTINUE_BUTTON') return;

    const rows = 10;
    if (appStore.getState().row < rows) {
      this.nextRow();
    } else {
      this.nextRound();
    }
  }

  nextRow() {
    dispatch({ action: 'NEXT_ROW' });
    this.getRow();
    this.getWords();
    this.findChild('Source')?.remove();
    this.setChildren([new Source({ parent: this, words: this.words ?? [] })]);
    console.log(this.row, this.words);
  }

  nextRound() {
    dispatch({ action: 'NEXT_ROUND' });
    this.getRound();
    this.getData();
    this.getRow();
    this.getWords();
    this.findChild('Puzzle')?.remove();
    this.findChild('Source')?.remove();
    this.setChildren([
      new Puzzle({ parent: this }),
      new Source({ parent: this, words: this.words ?? [] }),
    ]);
    console.log(this.row, this.words);
  }

  autoCompleteClick(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_ON_AUTO_COMPLETE') {
      this.findChild('Source')?.removeChildren();
      const currentRow = this.findChild('Puzzle')?.children[appStore.getState().row - 1];
      currentRow?.removeChildren();

      if (!this.words) return;
      const words: BaseComponent[] = this.words.map((word) => {
        return new Word({
          parent: this,
          content: word,
          attributes: { style: `width: ${getPuzzleWordWidth(this.words, word)}px` },
        });
      });
      currentRow?.setChildren(words);
      currentRow?.setClasses(styles.blocked);
      dispatch({ action: 'ROW_EQUAL_SOURCE' });
    }
  }
}
