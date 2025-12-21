import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './app.module.scss';
import '../../styles/global.scss';

export default class App extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      ...props,
      attributes: { id: 'app' },
      classes: styles.app,
      listeners: {
        click: () => {
          console.log('click');
        },
      },
    });

    this.subscriptions = [this.handleTestSub];
  }

  handleTestSub() {
    console.log('handleTestSub');
    return this;
  }
}
