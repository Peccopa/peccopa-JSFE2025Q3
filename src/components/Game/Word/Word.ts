import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/BaseComponent';
import styles from './word.module.scss';
import dispatch from '../../../services/dispatcher';

export default class Word extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.word,
      ...props,
    });

    this.render();
  }

  render() {
    if (this.parent?.element?.id === 'source') this.showSourceWord();
    if (this.parent?.element?.id === 'puzzle') this.showPuzzleWord();
  }

  showSourceWord() {
    this.setListeners({
      click: () => {
        dispatch({ action: 'CLICK_ON_SOURCE_WORD', payload: this.content });
        this.remove();
      },
    });
  }

  showPuzzleWord() {
    this.setListeners({
      click: () => {
        dispatch({ action: 'CLICK_ON_PUZZLE_WORD', payload: this.content });
        this.remove();
      },
    });
  }
}
