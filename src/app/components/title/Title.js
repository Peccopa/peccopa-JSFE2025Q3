import Component from '@/components/Component';
import { title } from '@/styles.modules';

export default class Title extends Component {
  constructor(
    element = 'h1',
    content = 'Header-1',
    modifier = '',
    classes = [
      title,
      `${title}_${element}`,
      `${title}_${element}${modifier && '_' + modifier}`,
    ]
  ) {
    super({ element, content, classes });
  }
}
