import BaseComponent from '@/core/BaseComponent';
import styles from './Overlay.module';

export default class Overlay extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.overlay, 'hidden'],
      parent,
    });

    // this.handleClick = this.handleClick.bind(this);

    this.childrenComponents = [];

    // this.setListeners({
    //   click: this.handleClick,
    // });
  }

  // handleClick() {
  // this.remove();
  // }

  onUnmount() {
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];
    this.removeListeners();
  }
}
