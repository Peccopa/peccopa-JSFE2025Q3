import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/baseComponent';
import styles from './header.module.scss';
import Container from '../container/container';
import GarageTitle from '../titles/garageTitle/garageTitle';
import GarageCounter from '../counters/garageCounter/garageCounter';
import appStore from '@/services/appStore';
import WinnersTitle from '../titles/winnersTitle/winnersTitle';
import WinnersCounter from '../counters/winnersCounter/winnersCounter';
import GarageButton from '../buttons/garageButton/garageButton';
import WinnersButton from '../buttons/winnersButton/winnersButton';
import UI_TEXT from '@/constants/uiText';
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
    const { view } = appStore.getState();

    const titleComponent = view === UI_TEXT.VIEWS.GARAGE ? new GarageTitle() : new WinnersTitle();
    const counterComponent =
      view === UI_TEXT.VIEWS.GARAGE ? new GarageCounter() : new WinnersCounter();

    const titleContainer = new Container({
      children: [titleComponent, counterComponent],
    });

    const buttonsContainer = new Container({
      children: [new GarageButton(), new WinnersButton()],
    });

    this.setChildren([titleContainer, buttonsContainer]);
  }
}
