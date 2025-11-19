import BaseComponent from '@/core/BaseComponent';
import styles from './ResultsScreen.module';
import Back from '../Back/Back';
import appStore from '../../core/appStore';
import Stats from '../Stats/Stats';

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

    const children = [];
    const results = appStore.getState().results;
    const sorted = [...results].sort((a, b) => a.time - b.time);
    sorted.forEach((e, i) => {
      if (i >= 5) return;
      children.push(new Stats({ parent: container }, e));
    });

    this.setChildren([container.setChildren(children), new Back(this)]);
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
