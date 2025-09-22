import Component from '@/components/Component';
import { footer } from '@/styles.modules';
import Links from './links/Links';
import Form from './form/Form';

export default class Footer extends Component {
  constructor(
    props = {
      element: 'footer',
      classes: [footer],
      children: [new Form(), new Links()],
    }
  ) {
    super(props);
  }
}
