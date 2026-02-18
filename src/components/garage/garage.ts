import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/baseComponent';
import styles from './garage.module.scss';
import Header from '../header/header';
import Footer from '../footer/footer';
import Controls from '../controls/controls';
import Field from '../field/field';

export default class Garage extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.garage,
      ...props,
    });

    this.render();
  }

  private render() {
    this.setChildren([new Header(), new Controls(), new Field(), new Footer()]);
  }
}
