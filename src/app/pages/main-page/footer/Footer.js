import Component from '@/components/Component';
import * as styles from './footer.modules';
import Form from './form/Form';
import Links from './links/Links';

export default class Footer extends Component {
  constructor(
    props = {
      element: 'footer',
      classes: [styles.footer],
      children: [new Form(), new Links()],
    }
  ) {
    super(props);
  }
}
