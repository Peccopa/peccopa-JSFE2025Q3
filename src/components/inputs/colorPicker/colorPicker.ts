import type { BaseComponentProps } from '@/types/components';
import BaseInput from '../baseInput';

export default class ColorPicker extends BaseInput {
  constructor(props?: BaseComponentProps) {
    super({
      type: 'color',
      attributes: {
        name: 'carColor',
      },
      ...props,
    });
  }
}
