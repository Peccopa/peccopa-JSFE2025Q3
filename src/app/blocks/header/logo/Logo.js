import Component from '@/utils/Component';
import { svgPath } from './svg-path';
import * as styles from './logo.modules.scss';

const path = new Component({
  namespace: 'http://www.w3.org/2000/svg',
  element: 'path',
  classes: [styles.logoPath],
  attributes: { fill: 'black', d: svgPath },
});

export default class Logo extends Component {
  constructor(
    props = {
      namespace: 'http://www.w3.org/2000/svg',
      element: 'svg',
      classes: [styles.logo],
      attributes: {
        width: 50,
        height: 50,
        viewBox: '0 0 50 50',
        fill: 'none',
      },
      children: [path],
    }
  ) {
    super(props);
  }
}
