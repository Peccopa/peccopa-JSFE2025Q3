import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './header.module.scss';
import Container from '../container/container';
import GarageTitle from '../titles/garageTitle/garageTitle';
import GarageCounter from '../counters/garageCounter/garageCounter';
import ButtonToGarage from '../buttons/buttonToGarage/buttonToGarage';
import ButtonToWinners from '../buttons/buttonToWinners/buttonToWinners';
import appStore from '@/services/appStore';
import WinnersTitle from '../titles/winnersTitle/winnersTitle';
import WinnersCounter from '../counters/winnersCounter/winnersCounter';
export default class Header extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'header',
      classes: styles.header,
      ...props,
    });

    this.render();
  }

  private render() {
    const { page } = appStore.getState();

    const titleComponent = page === 'Garage' ? new GarageTitle() : new WinnersTitle();
    const counterComponent = page === 'Garage' ? new GarageCounter() : new WinnersCounter();

    const titleContainer = new Container({
      children: [titleComponent, counterComponent],
    });

    const buttonsContainer = new Container({
      children: [new ButtonToGarage(), new ButtonToWinners()],
    });

    this.setChildren([titleContainer, buttonsContainer]);
  }
}
