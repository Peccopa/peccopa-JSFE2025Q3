import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './rules.module.scss';

export default class Rules extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'p',
      classes: styles.rules,
      ...props,
    });

    this.render();
  }

  render() {
    this.setContent(
      'RSS Puzzle is an interactive language-learning game where players build correct English sentences from shuffled words, unlock artwork puzzles, and improve their vocabulary and grammar through engaging gameplay.',
    );
  }
}
