import { REQUESTS } from '@/constants/requests';
import dispatch from '../dispatcher';

export async function fetchWinnersCarsCount() {
  try {
    const response = await fetch(REQUESTS.GET_WINNERS_CARS);
    const data = await response.json();
    const count = data.length;

    dispatch({ action: 'SET_WINNERS_CARS_COUNT', payload: count });
  } catch (error) {
    console.error('Error when receiving the number of cars:', error);
  }
}
