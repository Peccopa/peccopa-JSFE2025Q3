import type { Garage } from '@/types/server';
import dispatch from '../dispatcher';
import { REQUESTS } from '@/constants/requests';

export async function fetchGarageCars() {
  try {
    const response = await fetch(REQUESTS.GARAGE);
    const data: Garage = await response.json();
    const cars = data;

    dispatch({ action: 'SET_GARAGE_CARS', payload: cars });
  } catch (error) {
    console.error('Error when receiving the number of cars:', error);
  }
}
