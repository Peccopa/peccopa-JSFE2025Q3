import type { BaseComponentProps } from '@/types/components/base';
import BaseButton from '../baseButton';
import UI_TEXT from '@/constants/uiText';
import dispatch from '@/services/dispatcher';
import styles from './removeButton.module.scss';
import appStore from '@/services/appStore';

export default class RemoveButton extends BaseButton {
  constructor(props?: BaseComponentProps) {
    super({
      content: UI_TEXT.BUTTONS.REMOVE,
      listeners: {
        click: () => {
          this.playSound();
          this.removeCar();
        },
      },
      ...props,
    });

    this.render();
  }

  private render() {
    this.setClasses(styles.removeButton);
  }

  private removeCar(): void {
    const parentId = this.parent?.parent?.id;
    if (!parentId) return;

    const id = Number(parentId.split('-').pop());
    if (Number.isNaN(id)) return;

    dispatch({
      action: 'CLICK_ON_REMOVE_BUTTON',
      payload: id,
    });

    if (appStore.getState().isCarSelected) {
      const dock = this.parent?.parent;
      if (!dock) return;
      dispatch({ action: 'CLICK_ON_SELECT_BUTTON', payload: dock });
    }
  }
}
