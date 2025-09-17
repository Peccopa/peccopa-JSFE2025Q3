import Component from '@/utils/Component';
import App from './app/App';

export default class Root extends Component {
  constructor(
    props = {
      element: 'div',
      classes: ['root'],
      children: [new App()],
    }
  ) {
    super(props);
  }
}

export const root = new Root();

document.body.append(root.element);
console.log(root);
