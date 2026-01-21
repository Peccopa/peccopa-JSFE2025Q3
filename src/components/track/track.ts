import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './track.module.scss';
import Car from '../car/carSVG';

export default class Track extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.track,
      ...props,
    });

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
}
