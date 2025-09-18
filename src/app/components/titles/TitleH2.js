import Component from '@/utils/Component';
import * as styles from './title.modules';

export default class TitleH2 extends Component {
  constructor(
    content,
    props = {
      element: 'h2',
      classes: [styles.titleH2],
      content,
    }
  ) {
    super(props);
  }
}
