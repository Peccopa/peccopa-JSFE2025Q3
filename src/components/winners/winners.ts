import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './winners.module.scss';
import Header from '../header/header';
import Footer from '../footer/footer';

export default class Winners extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.winners,
      ...props,
    });

    this.render();
  }

  private render() {
    this.setChildren([new Header(), new Footer()]);
  }
}
