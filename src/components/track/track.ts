import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './track.module.scss';
import Container from '../container/container';
import SelectButton from '../buttons/selectButton/selectButton';
import TrackTitle from '../titles/trackTitle/trackTitle';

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
    const buttons = new Container();
    buttons.setClasses(styles.container);
    buttons.setChildren([
      new TrackTitle(),
      new SelectButton(),
      new SelectButton(),
      new SelectButton(),
      new SelectButton(),
    ]);

    this.setChild(buttons);
  }
}
