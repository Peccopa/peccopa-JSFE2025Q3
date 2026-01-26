import UI_TEXT from '@/constants/uiText';
import type { Signal, States } from '../types/store';
import saveToLocalStorage from './localSrorage';

// eslint-disable-next-line max-lines-per-function
export default function reducer(states: States, signal: Signal) {
  const { action, payload } = signal;
  const { currentState, initialState } = states;

  switch (action) {
    case 'STORE_INIT':
      return saveToLocalStorage({ ...currentState });
    case 'STORE_RESET':
      return saveToLocalStorage({ ...currentState, ...initialState });

    case 'CREATE_INPUT_CHANGE':
      return saveToLocalStorage({ ...currentState, createInputValue: payload });
    case 'UPDATE_INPUT_CHANGE':
      return saveToLocalStorage({ ...currentState, updateInputValue: payload });
    case 'CLICK_ON_CREATE_BUTTON':
      return saveToLocalStorage({ ...currentState, createInputValue: '' });
    case 'CLICK_ON_UPDATE_BUTTON':
      return saveToLocalStorage({ ...currentState, updateInputValue: '' });

    case 'CLICK_TO_GARAGE_BUTTON':
      return saveToLocalStorage({ ...currentState, view: UI_TEXT.VIEWS.GARAGE });
    case 'CLICK_TO_WINNERS_BUTTON':
      return saveToLocalStorage({ ...currentState, view: UI_TEXT.VIEWS.WINNERS });

    case 'SET_GARAGE_CARS':
      return saveToLocalStorage({
        ...currentState,
        garage: [...payload],
      });
    case 'SET_WINNERS_CARS':
      return saveToLocalStorage({
        ...currentState,
        counter: {
          ...currentState.counter,
          winnersCarsCount: payload.length,
        },
      });

    case 'CLICK_GARAGE_NEXT_BUTTON':
      return saveToLocalStorage({
        ...currentState,
        currentGaragePage: currentState.currentGaragePage + 1,
      });
    case 'CLICK_GARAGE_PREVIOUS_BUTTON':
      return saveToLocalStorage({
        ...currentState,
        currentGaragePage: currentState.currentGaragePage - 1,
      });

    case 'CLICK_ON_SELECT_BUTTON':
      const id = Number(signal.payload.element?.id.split('-').at(-1));

      return saveToLocalStorage({
        ...currentState,
        isCarSelected: !currentState.isCarSelected,
        selectedCarId: !currentState.isCarSelected ? id : null,
      });

    default:
      return currentState;
  }
}
