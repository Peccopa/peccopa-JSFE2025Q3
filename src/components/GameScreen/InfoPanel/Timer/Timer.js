import BaseComponent from '@/core/BaseComponent';
import styles from './Timer.module';
import appStore from '../../../../core/appStore';
import { dispatch } from '../../../../core/dispatcher';

export default class Timer extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.timer],
      content: '00:00',
      parent,
    });

    this.unsubscribes = appStore.subscribe([this.handleStoreUpdate]);

    const { time = 0, screen } = appStore.getState();
    console.log('--------------------------------------');
    this.updateDisplay(time);
    if (screen === 'GAME') this.startTimer();
  }

  handleStoreUpdate = (state) => {
    const { screen, time = 0 } = state;
    this.updateDisplay(time);
    if (screen === 'GAME') {
      if (!this.timer) this.startTimer();
    } else {
      if (this.timer) this.stopTimer();
    }
  };

  updateDisplay(seconds = 0) {
    if (!this.element) return; // элемент уже удалён, просто выходим
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    this.setContent(`${m}:${s}`);
  }

  startTimer() {
    this.stopTimer();
    this.timer = setInterval(() => {
      dispatch({ type: 'timer_TICK' }, 'timer');
    }, 1000);
  }

  stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  onUnmount() {
    if (Array.isArray(this.unsubscribes)) {
      this.unsubscribes.forEach((u) => typeof u === 'function' && u());
    } else if (typeof this.unsubscribes === 'function') {
      this.unsubscribes();
    }
    this.stopTimer();
  }
}
