import type { BaseComponentProps } from '@/types/components';
import UI_TEXT from '@/constants/uiText';
import BaseInput from '../baseInput';

export default class CreateInput extends BaseInput {
  constructor(props?: BaseComponentProps) {
    super({
      type: 'text',
      id: 'create-input',
      attributes: {
        name: 'carName',
        required: true,
        maxLength: 16,
      },

      placeholder: UI_TEXT.PLACEHOLDERS.CREATE_CARNAME,
      ...props,
    });
  }
}
