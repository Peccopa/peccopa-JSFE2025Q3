import { REQUESTS } from '@/constants/requests';
import type { CarState } from '@/types/server';

export default async function startEngineRequest(car: CarState) {
  try {
    const url = `${REQUESTS.ENGINE}?id=${car.id}&status=started`;
    const response = await fetch(url, {
      method: 'PATCH',
    });

    if (!response.ok) throw new Error('Failed to get engine status');
    const data = await response.json();

    console.log(data);

    // dispatch({ action: 'FETCH_GARAGE_CARS' });
  } catch (error) {
    console.error('Error creating car:', error);
  }
}
