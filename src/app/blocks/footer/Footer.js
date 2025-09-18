import Component from '@/utils/Component';
import * as styles from './footer.modules';

const container = new Component({
  element: 'div',
  classes: [styles.container],
  // children: [],
});

export default class Footer extends Component {
  constructor(
    props = {
      element: 'footer',
      classes: [styles.footer],
      children: [container],
    }
  ) {
    super(props);
  }
}
