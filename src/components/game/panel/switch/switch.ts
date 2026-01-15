import type { BaseComponentProps } from '../../../../types/components';
import BaseComponent from '../../../../core/baseComponent';
import styles from './switch.module.scss';
import dispatch from '../../../../services/dispatcher';
import appStore from '../../../../services/appStore';

export default class Switch extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      id: 'hint-switch',
      classes: styles.switch,
      ...props,
    });

    this.render();
  }

  render() {
    this.showHintSwitcher();
  }

  showHintSwitcher() {
    if (!appStore.getState().hint) this.setClasses(styles.active);
    this.setContent('👁‍🗨');
    this.setListeners({
      click: () => {
        this.toggleClasses(styles.active);
        dispatch({ action: 'SWITCH_TRANSLATE_HINT' });
      },
    });
  }
}
