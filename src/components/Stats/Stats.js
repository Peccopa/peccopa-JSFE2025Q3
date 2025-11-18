import BaseComponent from '@/core/BaseComponent';
import appStore from '../../core/appStore';
import styles from './Stats.module';

export default class Stats extends BaseComponent {
  constructor(props) {
    super({
      element: 'div',
      classes: [styles.stats],
      ...props,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });

    this.render();
  }

  render() {
    const mode = new BaseComponent({
      element: 'p',
      content: `mode: ${appStore.getState().gameMode}`,
      parent: this,
    });

    const score = new BaseComponent({
      element: 'p',
      content: `score: ${appStore.getState().score}`,
      parent: this,
    });

    const status = new BaseComponent({
      element: 'p',
      content: `status: ${appStore.getState().gameStatus === 'WIN' ? '🏆' : 'Lose...'}`,
      parent: this,
    });

    function getTime() {
      const seconds = appStore.getState().time;
      const m = String(Math.floor(seconds / 60)).padStart(2, '0');
      const s = String(seconds % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    const time = new BaseComponent({
      element: 'p',
      content: `time: ${getTime()}`,
      parent: this,
    });

    const steps = new BaseComponent({
      element: 'p',
      content: `steps: ${Math.floor(appStore.getState().steps)}`,
      parent: this,
    });

    this.setChildren([mode, score, status, time, steps]);
  }

  handleClick() {}

  onUnmount() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;
    this.removeListeners();
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
