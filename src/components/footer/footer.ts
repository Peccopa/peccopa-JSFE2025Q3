import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './footer.module.scss';
import Container from '@/components/container/container';
import PagesCounter from '@/components/counters/pagesCounter/pagesCounter';
import PagesTitle from '@/components/titles/pagesTitle/pagesTitle';
import UI_TEXT from '@/constants/uiText';
import appStore from '@/services/appStore';
import PreviousButton from '../buttons/previousButton/previousButton';
import NextButton from '../buttons/nextButton/nextButton';

export default class Footer extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'footer',
      classes: styles.footer,
      ...props,
    });

    this.render();
  }

  private render() {
    const { page, counter, currentGaragePage } = appStore.getState();

    const pageTitleMap = {
      [UI_TEXT.PAGES.GARAGE]: currentGaragePage,
      [UI_TEXT.PAGES.WINNERS]: counter.winnersCurrentPage,
    };

    const titleText = UI_TEXT.PAGES.PAGE;
    const titleCounter = pageTitleMap[page].toString();

    const titleContainer = new Container({
      children: [
        new PagesTitle({ tag: 'h2', content: titleText }),
        new PagesCounter({ content: titleCounter }),
      ],
    });
    titleContainer.setClasses(styles.container);

    const buttonsContainer = new Container({
      children: [new PreviousButton(), new NextButton()],
    });
    buttonsContainer.setClasses(styles.container);

    this.setChildren([titleContainer, buttonsContainer]);
  }
}
