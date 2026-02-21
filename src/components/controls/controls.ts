import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './controls.module.scss';
import Container from '../container/container';
import CreateInput from '../inputs/createInput/createInput';
import ColorPicker from '../inputs/colorPicker/colorPicker';
import CreateButton from '../buttons/createButton/createButton';
import UpdateInput from '../inputs/updateInput/updateInput';
import ButtonUpdate from '../buttons/updateButton/updateButton';
import RaceButton from '../buttons/raceButton/raceButton';
import ResetButton from '../buttons/resetButton/resetButton';
import GenerateButton from '../buttons/generateButton/generateButton';
import CreateForm from '../createForm/createForm';
import UpdatrForm from '../updateForm/updateForm';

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
    const createControls = new CreateForm();
    createControls.setChildren([new CreateInput(), new ColorPicker(), new CreateButton()]);

    const updateControls = new UpdatrForm();
    updateControls.setChildren([
      new UpdateInput().disable(),
      new ColorPicker().disable(),
      new ButtonUpdate().disable(),
    ]);

    const garageControls = new Container();
    garageControls.setChildren([new RaceButton(), new ResetButton(), new GenerateButton()]);

    this.setChildren([createControls, updateControls, garageControls]);
  }
}
