import { PUZZLE_ROW_WIDTH } from '../constants/constants';

function getPuzzleWordWidth(words: string[] | undefined, word: string): number {
  if (!words) return 0;
  const gap = 10;
  const totalLength = words.reduce((sum, w) => sum + w.length, 0);
  return Math.round((word.length / totalLength) * PUZZLE_ROW_WIDTH) - gap;
}

export default getPuzzleWordWidth;
