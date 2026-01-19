import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './header.module.scss';
import Container from '../container/container';
import Counter from '../counter/counter';
import Title from '../title/title';
import UI_TEXT from '@/constants/uiText';
import ButtonToGarage from '../buttons/buttonToGarage/buttonToGarage';
import ButtonToWinners from '../buttons/buttonToWinners/buttonToWinners';
import appStore from '@/services/appStore';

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
    const { page, counter } = appStore.getState();
    const pageTitleMap = {
      [UI_TEXT.PAGES.GARAGE]: counter.garageCarsCount,
      [UI_TEXT.PAGES.WINNERS]: counter.winnersCarsCount,
    };

    const titleText = page;
    const titleCounter = pageTitleMap[page].toString();

    const titleContainer = new Container({
      children: [new Title({ content: titleText }), new Counter({ content: titleCounter })],
    });

    const buttonsContainer = new Container({
      children: [new ButtonToGarage(), new ButtonToWinners()],
    });

    this.setChildren([titleContainer, buttonsContainer]);
  }
}
