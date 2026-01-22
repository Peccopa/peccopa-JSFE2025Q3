import { REQUESTS } from '@/constants/requests';
import dispatch from '../dispatcher';
import type { Garage } from '@/types/server';

export async function fetchWinnersCarsCount() {
  try {
    const response = await fetch(REQUESTS.WINNERS);
    const data: Garage = await response.json();
    const count: number = data.length;

    dispatch({ action: 'SET_WINNERS_CARS_COUNT', payload: count });
  } catch (error) {
    console.error('Error when receiving the number of cars:', error);
  }
}
