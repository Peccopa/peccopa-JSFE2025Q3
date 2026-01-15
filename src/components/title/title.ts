import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './title.module.scss';

export default class Title extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h1',
      classes: styles.title,
      ...props,
    });

    this.render();
  }

  render() {
    this.setContent('RSS Puzzle');
  }
}
