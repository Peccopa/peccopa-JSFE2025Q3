import type { Signal } from '@/types/store';

import { fetchGarageCars } from './middleware/fetchGarageCars';
import { fetchWinnersCarsCount } from './middleware/fetchWinnersCarsCount';
import { addCarToGarage } from './middleware/addCarToGarage';
import { removeCarFromGarage } from './middleware/removeCarFromGarage';
import { add100CarsToGarage } from './middleware/add100CarsToGarage';

export default async function middleware(signal: Signal) {
  switch (signal.action) {
    case 'ADD_CAR_TO_GARAGE': {
      addCarToGarage(signal.payload);
      break;
    }

    case 'CLICK_ON_REMOVE_BUTTON': {
      removeCarFromGarage(signal.payload);
      break;
    }

    case 'CLICK_ON_GENERATE_BUTTON': {
      add100CarsToGarage();
      break;
    }

    case 'FETCH_GARAGE_CARS': {
      fetchGarageCars();
      break;
    }

    case 'FETCH_WINNERS_CARS_COUNT': {
      fetchWinnersCarsCount();
      break;
    }

    default:
      break;
  }
}
