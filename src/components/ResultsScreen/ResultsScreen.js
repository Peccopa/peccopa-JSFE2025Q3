import BaseComponent from '@/core/BaseComponent';
import styles from './ResultsScreen.module';
// import Title from '../Title/Title';
// import { dispatch } from '../../core/dispatcher';
import Back from '../Back/Back';
import appStore from '../../core/appStore';
// import soundMenuClick from '@/assets/sounds/panel-click.mp3';

export default class ResultsScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    this.unsubscribes = appStore.subscribe([]);

    this.render();
  }

  render() {
    const container = new BaseComponent({
      parent: this,
      element: 'div',
      classes: styles.container,
    });

    this.setChildren([container.setChildren([]), new Back(this)]);
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
