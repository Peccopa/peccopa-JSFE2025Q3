import { constants } from '@/constants/gameConstants';
import getRandomInt from '@/utils/getRandomInt';
import shuffleArray from '@/utils/shuffleArray';
import appStore from '@/core/appStore';

export default function createGrid() {
  const { gameMode } = appStore.getState();
  const base = constants.classicGrid;
  const arr = {
    CLASSIC: base,
    RANDOM: shuffleArray(base),
    CHAOTIC: Array.from({ length: 27 }, () => getRandomInt(1, 9)),
  }[gameMode];

  return arr.map((value, id) => ({ id, value, selected: false, active: true }));
}
