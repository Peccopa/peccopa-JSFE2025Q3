import dispatch from '../dispatcher';
import { REQUESTS } from '@/constants/requests';

export async function fetchGarageCarsCount() {
  try {
    const response = await fetch(REQUESTS.GET_GARAGE_CARS);
    const data = await response.json();
    const count = data.length;

    dispatch({ action: 'SET_GARAGE_CARS_COUNT', payload: count });
  } catch (error) {
    console.error('Error when receiving the number of cars:', error);
  }
}
