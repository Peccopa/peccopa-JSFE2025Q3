import type { BaseComponentProps } from '@/types/components';
import BaseComponent from '@/core/baseComponent';
import styles from './controls.module.scss';
import Container from '../container/container';
import CreateInput from '../inputs/createInput/createInput';
import ColorPicker from '../inputs/colorPicker/colorPicker';
import ButtonCreate from '../buttons/buttonCreate/buttonCreate';
import UpdateInput from '../inputs/updateInput/updateInput';
import ButtonUpdate from '../buttons/buttonUpdate/buttonCreate';

export default class Controls extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.controls,
      ...props,
    });

    this.render();
  }

  render() {
    const createControls = new Container();
    createControls.setChildren([new CreateInput(), new ColorPicker(), new ButtonCreate()]);

    const updateControls = new Container();
    updateControls.setChildren([
      new UpdateInput().disable(),
      new ColorPicker().disable(),
      new ButtonUpdate().disable(),
    ]);

    this.setChildren([createControls, updateControls]);
  }
}
