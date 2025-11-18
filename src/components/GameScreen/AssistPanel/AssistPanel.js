import BaseComponent from '@/core/BaseComponent';
import styles from './AssistPanel.module';
import AddNumbers from './Add/Add';
import Eraser from './Eraser/Eraser';
import Hints from './Hints/Hints';
import Reverts from './Reverts/Reverts';
import Shuffle from './Shuffle/Shuffle';

export default class AssistPanel extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.panel],
      id: 'assist',
      parent,
    });

    this.childrenComponents = []; // для удобного хранения дочерних компонентов
    this.render();
  }

  render() {
    // Сначала удаляем предыдущих детей, если есть
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    const addNumbers = new AddNumbers({ parent: this });
    const eraser = new Eraser({ parent: this });
    const hints = new Hints({ parent: this });
    const reverts = new Reverts({ parent: this });
    const shuffle = new Shuffle({ parent: this });

    this.childrenComponents.push(addNumbers, eraser, hints, reverts, shuffle);

    // Используем метод setChildren базового класса
    this.setChildren(this.childrenComponents);
  }

  onUnmount() {
    // Удаляем всех детей при размонтировании
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];
  }
}
