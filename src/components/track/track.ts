import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './track.module.scss';
import Car from '../car/carSVG';
import type { Signal, State } from '@/types/store';
import appStore from '@/services/appStore';

export default class Track extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.track,
      ...props,
    });

    this.subscriptions = appStore.subscribe([
      (state: State, signal: Signal) => this.blockComponent(state, signal),
    ]);

    this.render();
  }

  render() {
    const flags = new BaseComponent({
      tag: 'img',
      classes: styles.flags,
      source: './images/flags.svg',
    });
    this.setChildren([new Car(), flags]);
  }

  blockComponent(_state: State, signal: Signal) {
    if (signal.action === 'CLICK_ON_SELECT_BUTTON') {
      if (this.parent === signal.payload) return;

      if (this.element?.classList.contains(styles.blocked)) {
        this.removeClasses(styles.blocked);
      } else {
        this.setClasses(styles.blocked);
      }
    }
  }
}
