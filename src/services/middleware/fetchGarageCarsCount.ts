import type { Garage } from '@/types/server';
import dispatch from '../dispatcher';
import { REQUESTS } from '@/constants/requests';

export async function fetchGarageCarsCount() {
  try {
    const response = await fetch(REQUESTS.GARAGE);
    const data: Garage = await response.json();
    const count: number = data.length;

    dispatch({ action: 'SET_GARAGE_CARS_COUNT', payload: count });
  } catch (error) {
    console.error('Error when receiving the number of cars:', error);
  }
}
