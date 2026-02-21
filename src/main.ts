import BaseComponent from '@/core/components/BaseComponent';
import { ButtonComponent } from './core/components/ButtonComponent';
import { InputComponent } from './core/components/InputComponent';
import { FormComponent } from './core/components/FormComponent';

// Создаём корневой компонент
const root = new BaseComponent({ id: 'root', classes: 'root-container' });
document.body.appendChild(root.element!);
console.log('Создан корневой компонент:', root);

setTimeout(() => {
  // Добавляем дочерний компонент
  const child1 = new BaseComponent({ tag: 'div', content: 'Дочерний 1', classes: 'child' });
  root.appendChildren(child1);
  console.log('Добавлен дочерний компонент:', child1);
  // Меняем контент через 2 секунды
  setTimeout(() => {
    child1.setContent('Дочерний 1 — обновлённый контент');
    console.log('Обновлён контент дочернего компонента');
    // Добавляем ещё одного ребёнка
    const child2 = new BaseComponent({
      tag: 'div',
      content: 'Дочерний 2',
      classes: ['child', 'highlight'],
    });
    root.appendChildren(child2);
    console.log('Добавлен второй дочерний компонент:', child2);
    // Меняем классы
    child2.toggleClasses('highlight');
    console.log('Переключен класс highlight у child2');
    // Меняем атрибуты
    child2.setAttributes({ 'data-test': 'true', hidden: false });
    console.log('Установлены атрибуты child2');
    // Меняем стиль
    child2.setStyle({ backgroundColor: 'violet', color: 'white', padding: '10px' });
    console.log('Заданы стили для child2');
    // Показываем и скрываем с анимацией
    setTimeout(() => {
      child2.hide(true, 1000);
      console.log('child2 скрыт с анимацией 1 сек');
      setTimeout(() => {
        child2.show(true, 1000);
        console.log('child2 показан с анимацией 1 сек');
        // Удаляем дочернего 1
        setTimeout(() => {
          root.destroyChildren([child1]);
          console.log('Удалён дочерний компонент child1');
          // Меняем id и title root
          root.setId('root-new').setTitle('Root Component');
          console.log('Обновлены id и title корневого компонента');
          // Полностью удаляем всё через 2 сек
          setTimeout(() => {
            root.remove();
            console.log('Все компоненты удалены, DOM очищен');
          }, 2000);
        }, 2000);
      }, 1500);
    }, 1500);
  }, 2000);
}, 1000);
