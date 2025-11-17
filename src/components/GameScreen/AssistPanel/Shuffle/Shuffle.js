import BaseComponent from '@/core/BaseComponent';
import styles from './Shuffle.module';
import appStore from '@/core/appStore';
import { dispatch } from '@/core/dispatcher';
import soundPanelClick from '@/assets/sounds/panel-click.mp3';

export default class Shuffle extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.shuffle],
      content: 'Shuffle',
      parent,
    });

    this.childrenComponents = [];
    this.handleClick = this.handleClick.bind(this);

    // Навешиваем слушатель единожды
    this.setListeners({
      click: this.handleClick,
    });

    // Компонент счётчика
    this.count = new BaseComponent({
      element: 'div',
      content: appStore.getState().shuffleCount,
      classes: styles.count,
      parent: this,
    });

    this.childrenComponents.push(this.count);
    this.setChildren(this.childrenComponents);

    // если счетчик 0 — помечаем неактивным
    if (appStore.getState().shuffleCount === 0) {
      this.setClasses('inactive-dark');
    }
  }

  handleClick() {
    if (appStore.getState().sound === 'ON') {
      const click = new Audio(soundPanelClick);
      click.play();
    }
    // защита от многокликов
    if (appStore.getState().shuffleCount === 0) return;

    // сначала диспатчим действие, чтобы store обновился
    dispatch({ type: 'shuffle_USE', from: 'Shuffle', action: 'UseShuffle' });

    // затем читаем текущее состояние и обновляем локальный UI счётчика
    const count = appStore.getState().shuffleCount;
    this.count.setContent(count);

    if (count === 0) this.setClasses('inactive-dark');
  }

  onUnmount() {
    // Удаляем дочерние компоненты
    this.childrenComponents.forEach((child) => child.remove());
    this.childrenComponents = [];

    // Отписка слушателей
    this.removeListeners();
  }
}
