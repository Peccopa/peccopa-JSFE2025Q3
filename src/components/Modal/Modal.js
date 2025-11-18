import BaseComponent from '@/core/BaseComponent';
import styles from './Modal.module';

export default class Modal extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.modal, 'hidden'],
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });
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
