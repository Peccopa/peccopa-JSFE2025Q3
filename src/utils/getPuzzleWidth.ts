import { GAME_CONSTANTS, PUZZLE_ROW_WIDTH } from '../constants/constants';

function getPuzzleWordWidth(words: string[] | undefined, word: string): number {
  if (!words) return 0;
  const gap = GAME_CONSTANTS.WORD_GAP;
  const totalGap = gap * (words.length - 1);
  const totalLength = words.reduce((sum, w) => sum + w.length, 0);
  const availableWidth = PUZZLE_ROW_WIDTH - totalGap;
  return Math.round((word.length / totalLength) * availableWidth);
}

export default getPuzzleWordWidth;
