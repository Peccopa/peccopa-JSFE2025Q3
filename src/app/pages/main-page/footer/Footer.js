import Component from '@/components/Component';
import Links from './links/Links';
import { footer } from '@/styles.modules';

export default class Footer extends Component {
  constructor(
    props = {
      element: 'footer',
      classes: [footer],
      children: [new Links()],
    }
  ) {
    super(props);
  }
}
