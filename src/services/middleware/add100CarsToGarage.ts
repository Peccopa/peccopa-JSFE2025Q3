import dispatch from '../dispatcher';
import { REQUESTS } from '@/constants/requests';
import generateCarPayload from './generateCarPayload';

export async function add100CarsToGarage() {
  try {
    const requests = Array.from({ length: 100 }, () =>
      fetch(REQUESTS.GARAGE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(generateCarPayload()),
      }),
    );

    const responses = await Promise.all(requests);

    if (responses.some((response) => !response.ok)) {
      throw new Error('Some cars were not created');
    }

    dispatch({ action: 'FETCH_GARAGE_CARS' });
  } catch (error) {
    console.error('Error creating 100 cars:', error);
  }
}
