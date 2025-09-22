import Component from '@/components/Component';
import { svgPath } from './svg-path';
import { logo, logo_path } from '@/styles.modules.scss';

const path = new Component({
  namespace: 'http://www.w3.org/2000/svg',
  element: 'path',
  classes: [logo_path],
  attributes: { fill: '#FF3C3C', d: svgPath },
});

export default class Logo extends Component {
  constructor(
    props = {
      namespace: 'http://www.w3.org/2000/svg',
      element: 'svg',
      classes: [logo],
      attributes: {
        width: 19,
        height: 17,
        viewBox: '0 0 19 17',
        fill: 'none',
      },
      children: [path],
    }
  ) {
    super(props);
  }
}
