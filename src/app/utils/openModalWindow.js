import Component from '@/components/Component';
import toggleBodyScroll from './toggleBodyScroll';
import Form from '../pages/main-page/footer/form/Form';
import {
  layer,
  modal_window,
  modal_cross,
  modal_cross_line_1,
  modal_cross_line_2,
} from '@/styles.modules';

export default function openModalWindow() {
  if (document.body.firstChild.className === layer) return;

  toggleBodyScroll();
  const form = new Form();
  form.setClasses([modal_window]);
  form.appendChild(
    new Component({
      element: 'div',
      classes: [modal_cross],
      children: [
        new Component({
          element: 'div',
          classes: [modal_cross_line_1],
        }),
        new Component({
          element: 'div',
          classes: [modal_cross_line_2],
        }),
      ],
    })
  );

  const overlay = new Component({
    element: 'div',
    classes: [layer],
    children: [form],
    event: {
      click: (event) => {
        const name = event.target.className;
        if (
          name === layer ||
          name === modal_cross ||
          name === modal_cross_line_1 ||
          name === modal_cross_line_2
        ) {
          (overlay.element.remove(), toggleBodyScroll());
        }
      },
    },
  });

  document.body.prepend(overlay.element);
}
