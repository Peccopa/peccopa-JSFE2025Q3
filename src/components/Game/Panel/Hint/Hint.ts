import type { BaseComponentProps } from '../../../../types/components';
import BaseComponent from '../../../../core/BaseComponent';
import styles from './hint.module.scss';
import appStore from '../../../../services/appStore';
import type { Signal, State } from '../../../../types/store';

export default class Hint extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      id: 'hint',
      classes: styles.hint,
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state, signal) => this.setTranslateText(state, signal),
    ]);

    this.render();
  }

  render() {
    if (!appStore.getState().hint) this.setClasses(styles.hide);
  }

  setTranslateText(_state: State, signal: Signal) {
    if (signal.action === 'GET_ROW') {
      this.setContent(signal.payload);
    }
    if (signal.action === 'SWITCH_TRANSLATE_HINT') {
      if (appStore.getState().hint) this.removeClasses(styles.hide);
      if (!appStore.getState().hint) this.setClasses(styles.hide);
    }
    if (signal.action === 'ROW_EQUAL_SOURCE') {
      this.removeClasses(styles.hide);
    }
    if (signal.action === 'NEXT_ROW' || signal.action === 'NEXT_ROUND') {
      if (!appStore.getState().hint) this.setClasses(styles.hide);
    }
  }
}
