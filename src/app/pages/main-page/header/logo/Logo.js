import Component from '@/components/Component';
import { svgPath } from './svg-path';
import { logo, logo_svg, logo_path } from '@/styles.modules.scss';

const path = new Component({
  namespace: 'http://www.w3.org/2000/svg',
  element: 'path',
  classes: [logo_path],
  attributes: { fill: '#FF3C3C', d: svgPath },
});

const svg = new Component({
  namespace: 'http://www.w3.org/2000/svg',
  element: 'svg',
  classes: [logo_svg],
  attributes: {
    width: 19,
    height: 17,
    viewBox: '0 0 19 17',
    fill: 'none',
  },
  children: [path],
});

export default class Logo extends Component {
  constructor(
    props = {
      element: 'a',
      href: '/',
      classes: [logo],
      children: [svg],
    }
  ) {
    super(props);
  }
}
