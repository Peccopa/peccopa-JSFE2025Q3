/**
 * Возвращает случайное целое число в диапазоне [min, max] включительно.
 * @param {number} min - Нижняя граница (включительно)
 * @param {number} max - Верхняя граница (включительно)
 * @returns {number} Случайное целое число
 */
export default function getRandomInt(min, max) {
  const lower = Math.ceil(min);
  const upper = Math.floor(max);
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}
