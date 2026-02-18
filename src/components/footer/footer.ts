import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/baseComponent';
import styles from './footer.module.scss';
import Container from '@/components/container/container';
import PagesCounter from '@/components/counters/pagesCounter/pagesCounter';
import ViewsTitle from '@/components/titles/pagedTitle/pagesTitle';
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
    const { view, counter, currentGaragePage } = appStore.getState();

    const viewTitleMap = {
      [UI_TEXT.VIEWS.GARAGE]: currentGaragePage,
      [UI_TEXT.VIEWS.WINNERS]: counter.winnersCurrentPage,
    };

    const titleText = UI_TEXT.PAGE;
    const titleCounter = viewTitleMap[view].toString();

    const titleContainer = new Container({
      children: [
        new ViewsTitle({ tag: 'h2', content: titleText }),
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
