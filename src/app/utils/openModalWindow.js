import Component from '@/components/Component';
import toggleBodyScroll from './toggleBodyScroll';
// import Form from '../pages/main-page/footer/form/Form';
import { layer } from '@/styles.modules';

export default function openModalWindow() {
  toggleBodyScroll();
  const overlay = new Component({
    element: 'div',
    classes: [layer],
    //     children: [new Form()],
  });

  document.body.prepend(overlay.element);
}

// event: {
//   click: () => {
//     (overlay.element.remove(), toggleBodyScroll());
//   },
// },
