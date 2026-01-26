import { REQUESTS } from '@/constants/requests';
import dispatch from '../dispatcher';
import type { Winners } from '@/types/server';

export async function fetchWinnersCars() {
  try {
    const response = await fetch(REQUESTS.WINNERS);
    const data: Winners = await response.json();

    dispatch({ action: 'SET_WINNERS_CARS', payload: data });
  } catch (error) {
    console.error('Error when receiving the number of cars:', error);
  }
}
