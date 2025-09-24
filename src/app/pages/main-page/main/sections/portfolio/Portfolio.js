import Component from '@/components/Component';
import { portfolio, portfolio_container } from '@/styles.modules';

export default class Portfolio extends Component {
  constructor(
    props = {
      id: 'portfolio',
      element: 'section',
      classes: [portfolio],
      children: [
        new Component({
          element: 'div',
          classes: [portfolio_container],
          children: [],
        }),
      ],
    }
  ) {
    super(props);
  }
}
