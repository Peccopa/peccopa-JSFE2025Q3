import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './garage.module.scss';
import ButtonToGarage from '../buttons/buttonToGarage/buttonToGarage';
import buttonToWinners from '../buttons/buttonToWinners/buttonToWinners';

export default class Garage extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.garage,
      ...props,
    });

    this.render();
  }

  render() {
    this.renderContent();
  }

  private renderContent() {
    this.setChildren([
      new ButtonToGarage({ parent: this.parent }),
      new buttonToWinners({ parent: this.parent }),
    ]);
  }
}
