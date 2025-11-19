import BaseComponent from '@/core/BaseComponent';
// import appStore from '../../core/appStore';
import styles from './Stats.module';

export default class Stats extends BaseComponent {
  constructor(props, results) {
    super({
      element: 'div',
      classes: [styles.stats],
      ...props,
    });

    this.results = results;

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });

    this.render();
  }

  render() {
    const mode = new BaseComponent({
      element: 'p',
      content: `mode: ${this.results.gameMode}`,
      parent: this,
    });

    const score = new BaseComponent({
      element: 'p',
      content: `score: ${this.results.score}`,
      parent: this,
    });

    const status = new BaseComponent({
      element: 'p',
      content: `status: ${this.results.gameStatus === 'WIN' ? '🏆' : '❌'}`,
      parent: this,
    });

    const getTime = () => {
      const seconds = this.results.time;
      const m = String(Math.floor(seconds / 60)).padStart(2, '0');
      const s = String(seconds % 60).padStart(2, '0');
      return `${m}:${s}`;
    };

    const time = new BaseComponent({
      element: 'p',
      content: `time: ${getTime()}`,
      parent: this,
    });

    const steps = new BaseComponent({
      element: 'p',
      content: `steps: ${Math.floor(this.results.steps)}`,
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
