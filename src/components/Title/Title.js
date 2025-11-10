import BaseComponent from '@/core/BaseComponent';
import { title } from './Title.module.scss';

export default class Title extends BaseComponent {
  constructor({ text = '', level = 1, classes = '', ...props } = {}) {
    super({
      element: `h${level}`,
      content: text,
      classes: [title, classes],
      ...props,
    });
  }
}
