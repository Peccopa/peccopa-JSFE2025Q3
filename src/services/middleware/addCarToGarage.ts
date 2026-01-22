import dispatch from '../dispatcher';
import { REQUESTS } from '@/constants/requests';
import type { CarPayload } from '@/types/store';

export async function addCarToGarage(payload: CarPayload) {
  try {
    const response = await fetch(REQUESTS.GARAGE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('Failed to create car');
    }

    dispatch({ action: 'FETCH_GARAGE_CARS' });
  } catch (error) {
    console.error('Error creating car:', error);
  }
}
