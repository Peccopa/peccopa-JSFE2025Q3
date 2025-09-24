import Component from '@/components/Component';
import { faq, faq_container } from '@/styles.modules';

export default class Faq extends Component {
  constructor(
    props = {
      id: 'faq',
      element: 'section',
      classes: [faq],
      children: [
        new Component({
          element: 'div',
          classes: [faq_container],
          children: [],
        }),
      ],
    }
  ) {
    super(props);
  }
}
