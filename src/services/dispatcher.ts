import type { Signal } from '../types/store';
import appStore from './appStore';
import reducer from './reducer';
import middleware from './middleware';

export default function dispatch(signal: Signal) {
  middleware(signal);

  const states = {
    currentState: appStore.getState(),
    initialState: appStore.getInitialState(),
  };

  const newState = reducer(states, signal);
  appStore.setState(newState, signal);
}
