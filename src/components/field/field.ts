import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './field.module.scss';
import Dock from '../dock/dock';
import appStore from '@/services/appStore';
import DockTitle from '../titles/dockTitle/dockTitle';
import Car from '../car/carSVG';
import dispatch from '@/services/dispatcher';
import type { Signal, State } from '@/types/store';
import { APP_CONSTANTS } from '@/constants/constants';

export default class Field extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.field,
      ...props,
    });

    this.subscriptions = appStore.subscribe([(state, signal) => this.updateGarage(state, signal)]);

    this.render();
  }

  private render() {
    if (this.children.length > 0) this.removeChildren();

    this.showGarage();
    dispatch({ action: 'FETCH_GARAGE_CARS' });
  }

  private updateGarage(_state: State, signal: Signal): void {
    if (
      signal.action === 'SET_GARAGE_CARS' ||
      signal.action === 'CLICK_GARAGE_NEXT_BUTTON' ||
      signal.action === 'CLICK_GARAGE_PREVIOUS_BUTTON'
    ) {
      if (this.children.length > 0) this.removeChildren();
      this.showGarage();
    }
  }

  private async showGarage() {
    const { garage, currentGaragePage } = appStore.getState();

    const start = (currentGaragePage - 1) * APP_CONSTANTS.CARS_PER_GARAGE_PAGE;
    const end = start + APP_CONSTANTS.CARS_PER_GARAGE_PAGE;
    const carsOnPage = garage.slice(start, end);

    if (!carsOnPage.length && garage.length > 0)
      dispatch({ action: 'CLICK_GARAGE_PREVIOUS_BUTTON' });

    carsOnPage.forEach(({ name, color, id }) => {
      const dock = new Dock({ id: `dock-${id}` });
      dock.findChild(DockTitle)?.setContent(name);
      dock.findChild(Car)?.setColor(color);
      this.setChild(dock);
    });
  }
}
