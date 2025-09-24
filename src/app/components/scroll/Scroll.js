import Component from '@/components/Component';
import { scroll, scroll_text, scroll_arrow } from '@/styles.modules';

const text = new Component({
  element: 'span',
  content: 'Scroll down',
  classes: [scroll_text],
});

const arrow = new Component({
  namespace: 'http://www.w3.org/2000/svg',
  classes: [scroll_arrow],
  element: 'svg',
  attributes: { width: '24', height: '24', viewBox: '0 0 24 24', fill: 'none' },
  children: [
    new Component({
      namespace: 'http://www.w3.org/2000/svg',
      element: 'path',
      attributes: {
        d: 'M12 5V19',
        stroke: 'white',
        'stroke-width': '1.5',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      },
    }),
    new Component({
      namespace: 'http://www.w3.org/2000/svg',
      element: 'path',
      attributes: {
        d: 'M19 12L12 19L5 12',
        stroke: 'white',
        'stroke-width': '1.5',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      },
    }),
  ],
});

export default class Scroll extends Component {
  constructor(
    event = 'click',
    callback = () => alert('click'),
    props = {
      element: 'div',
      classes: [scroll],
      event,
      callback,
      children: [text, arrow],
    }
  ) {
    super(props);
  }
}
