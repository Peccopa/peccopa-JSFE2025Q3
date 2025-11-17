import BaseComponent from '@/core/BaseComponent';
import styles from './Reverts.module';
import appStore from '@/core/appStore';
import { dispatch } from '@/core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';

export default class Reverts extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.reverts],
      content: 'Revert',
      parent,
    });

    // Биндим один раз
    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });

    this.setChildren([
      (this.count = new BaseComponent({
        element: 'div',
        content: appStore.getState().revertCount,
        classes: styles.count,
        parent: this,
      })),
    ]);

    const state = appStore.getState();
    if (!state.revertGrid.length || !state.revertCount)
      this.setClasses('inactive-dark');

    this.unsubscribes = appStore.subscribe([this.handleCheckRevert]);
  }

  handleClick() {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
    }
    this.clickRevert();
  }

  clickRevert() {
    this.setClasses('inactive-dark');
    dispatch({ type: 'revert_USE', from: 'Revert', action: 'UseRevert' });
    this.count.setContent(0);
  }

  handleCheckRevert = (_, { action }) => {
    if (
      action === 'UpdateGrid' ||
      action === 'OneUpdateGrid' ||
      action === 'UseRevert'
    ) {
      const state = appStore.getState();
      if (
        state.revertGrid.length &&
        state.revertCount &&
        state.score >= state.revertScore
      ) {
        this.removeClasses('inactive-dark');
        this.count.setContent(1);
      } else {
        this.count.setContent(0);
        this.setClasses('inactive-dark');
      }
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
