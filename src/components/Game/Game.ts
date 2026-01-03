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
  }

  getWords() {
    this.words = this.row?.textExample.split(' ');
  }
}
