import BaseComponent from '@/core/BaseComponent';
import styles from './Shuffle.module';

export default class Shuffle extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.shuffle],
      content: 'Shuffle',
      parent,
    });

    this.childrenComponents = [];

    // Компонент счётчика
    const countComponent = new BaseComponent({
      element: 'div',
      content: '5', // если позже будет состояние — легко подключим
      classes: styles.count,
      parent: this,
    });

    this.childrenComponents.push(countComponent);
    this.setChildren(this.childrenComponents);
  }

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Удаляем слушатели, если появятся
    this.removeListeners();
  }
}
