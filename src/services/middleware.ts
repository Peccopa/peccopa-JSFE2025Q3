import type { Signal } from '@/types/store';
import { fetchGarageCars } from './middleware/fetchGarageCars';
import { fetchWinnersCars } from './middleware/fetchWinnersCars';
import { createCarInGarage } from './middleware/createCarInGarage';
import { removeCarFromGarage } from './middleware/removeCarFromGarage';
import { add100CarsToGarage } from './middleware/add100CarsToGarage';
import { updateCarInGarage } from './middleware/updateCarInGarage';
import startEngineRequest from './middleware/startEngineRequest';

export default async function middleware(signal: Signal) {
  switch (signal.action) {
    case 'CREATE_CAR_IN_GARAGE': {
      createCarInGarage(signal.payload);
      break;
    }

    case 'UPDATE_CAR_IN_GARAGE': {
      updateCarInGarage(signal.payload);
      break;
    }

    case 'CLICK_ON_REMOVE_BUTTON': {
      removeCarFromGarage(signal.payload);
      break;
    }

    case 'CLICK_ON_START_BUTTON': {
      startEngineRequest(signal.payload);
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

    case 'FETCH_WINNERS_CARS': {
      fetchWinnersCars();
      break;
    }

    default:
      break;
  }
}
