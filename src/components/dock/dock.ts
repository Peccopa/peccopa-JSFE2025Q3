import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './dock.module.scss';
import Container from '../container/container';
import SelectButton from '../buttons/selectButton/selectButton';
import DockTitle from '../titles/dockTitle/dockTitle';
import Track from '../track/track';
import RemoveButton from '../buttons/removeButton/removeButton';
import StartButton from '../buttons/startButton/startButton';
import BrakeButton from '../buttons/brakeButton/brakeButton';
import type { EngineStatus } from '@/types/server';

export default class Dock extends BaseComponent {
  engineStatus: EngineStatus = 'initial';

  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.dock,
      ...props,
    });

    this.render();
  }

  render() {
    const buttons = new Container();
    buttons.setClasses(styles.container);
    buttons.setChildren([
      new DockTitle(),
      new SelectButton(),
      new RemoveButton(),
      new StartButton(),
      new BrakeButton(),
    ]);

    this.setChildren([buttons, new Track()]);
  }
}
