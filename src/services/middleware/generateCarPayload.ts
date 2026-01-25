import { CAR_BRANDS } from '@/constants/carBrands';
import { CAR_MODELS } from '@/constants/carModels';
import type { CarPayload } from '@/types/store';
import getRandomColor from '@/utils/getRandomColor';
import getRandomInt from '@/utils/getRandomInt';

export default function generateCarPayload(): CarPayload {
  const brand = CAR_BRANDS[getRandomInt(0, CAR_BRANDS.length - 1)];
  const model = CAR_MODELS[getRandomInt(0, CAR_MODELS.length - 1)];

  return {
    name: `${brand} ${model}`,
    color: getRandomColor(),
  };
}
