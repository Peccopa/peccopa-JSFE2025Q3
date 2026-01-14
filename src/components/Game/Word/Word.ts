import type { BaseComponentProps } from '../../../types/components';
import BaseComponent from '../../../core/baseComponent';
import styles from './word.module.scss';
import dispatch from '../../../services/dispatcher';

export default class Word extends BaseComponent {
  width: number | undefined;

  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.word,
      ...props,
    });

    this.render();
  }

  render() {
    if (this.parent?.id === 'source') this.showSourceWord();
    if (this.parent?.parent?.id === 'puzzle') this.showPuzzleWord();
  }

  showSourceWord() {
    this.setListeners({
      click: () => {
        dispatch({
          action: 'CLICK_ON_SOURCE_WORD',
          payload: { content: this.content, width: this.element?.offsetWidth || 0 },
        });
        this.remove();
      },
    });
  }

  showPuzzleWord() {
    this.setListeners({
      click: () => {
        dispatch({
          action: 'CLICK_ON_PUZZLE_WORD',
          payload: { content: this.content, width: this.element?.offsetWidth || 0 },
        });
        this.remove();
      },
    });
  }
}
