import type { Signal } from '../types/store';
import appStore from './appStore';
import reducer from './reducer';

export default function dispatch(signal: Signal) {
  const newState = reducer(appStore.getState(), signal);
  appStore.setState(newState, signal);
}
