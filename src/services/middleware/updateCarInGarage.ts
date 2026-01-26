import dispatch from '../dispatcher';
import { REQUESTS } from '@/constants/requests';
import type { CarPayloadUpdate } from '@/types/store';

export async function updateCarInGarage(payload: CarPayloadUpdate) {
  try {
    const response = await fetch(`${REQUESTS.GARAGE}/${payload.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: payload.name, color: payload.color }),
    });

    if (!response.ok) throw new Error('Failed to update car');

    dispatch({ action: 'FETCH_GARAGE_CARS' });
  } catch (error) {
    console.error('Error creating car:', error);
  }
}
