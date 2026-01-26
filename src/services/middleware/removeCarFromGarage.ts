import { REQUESTS } from '@/constants/requests';
import dispatch from '../dispatcher';

export async function removeCarFromGarage(id: number | undefined) {
  try {
    const response = await fetch(`${REQUESTS.GARAGE}/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      dispatch({ action: 'FETCH_GARAGE_CARS' });
    } else if (response.status === 404) {
      console.warn(`Car with id ${id} not found.`);
    } else {
      console.error(`Failed to delete car with id ${id}. Status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error when deleting the car:', error);
  }
}
