import type { Signal } from '@/types/store';
import { fetchGarageCarsCount } from './middleware/fetchGarageCarsCount';
import { fetchWinnersCarsCount } from './middleware/fetchWinnersCarsCount';

export default async function middleware(signal: Signal) {
  if (signal.action === 'FETCH_GARAGE_CARS_COUNT') fetchGarageCarsCount();
  if (signal.action === 'FETCH_WINNERS_CARS_COUNT') fetchWinnersCarsCount();
}
