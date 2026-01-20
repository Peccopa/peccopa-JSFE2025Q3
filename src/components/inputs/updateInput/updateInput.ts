import type { BaseComponentProps } from '@/types/components';
import UI_TEXT from '@/constants/uiText';
import BaseInput from '../baseInput';

export default class UpdateInput extends BaseInput {
  constructor(props?: BaseComponentProps) {
    super({
      type: 'text',
      id: 'update-input',
      placeholder: UI_TEXT.PLACEHOLDERS.UPDATE_CARNAME,
      ...props,
    });
  }
}
