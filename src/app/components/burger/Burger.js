import Component from '@/components/Component';
import { burger, burger_top_line, burger_btm_line } from '@/styles.modules';

const topLine = new Component({
  element: 'div',
  classes: [burger_top_line],
});

const btmLine = new Component({
  element: 'div',
  classes: [burger_btm_line],
});

export default class Burger extends Component {
  constructor(
    event,
    callback,
    props = {
      element: 'div',
      classes: [burger],
      children: [topLine, btmLine],
    }
  ) {
    super({ event, callback, ...props });
  }
}
