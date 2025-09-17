import Component from '@/utils/Component';

export default class Container extends Component {
  constructor(
    props = {
      element: 'div',
      classes: ['container'],
    }
  ) {
    super(props);
  }
}
