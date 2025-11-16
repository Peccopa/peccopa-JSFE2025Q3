export function countPairs(grid) {
  const cols = 9;
  const pairs = [];
  const usedIndices = new Set();

  for (let i = 0; i < grid.length; i++) {
    if (usedIndices.has(i) || grid[i].value === '') continue;

    const currentVal = Number(grid[i].value);
    if (isNaN(currentVal)) continue;

    // Горизонталь: ищем справа
    for (let j = i + 1; j < i + cols && j < grid.length; j++) {
      if (usedIndices.has(j)) continue;
      if (grid[j].value === '') continue;

      const nextVal = Number(grid[j].value);
      if (isNaN(nextVal)) break;

      if (currentVal === nextVal || currentVal + nextVal === 10) {
        pairs.push([i, j]);
        usedIndices.add(i);
        usedIndices.add(j);
      }
      break; // после первой непустой ячейки останавливаем поиск
    }

    // Вертикаль: ищем вниз
    for (let j = i + cols; j < grid.length; j += cols) {
      if (usedIndices.has(j)) continue;
      if (grid[j].value === '') continue;

      const nextVal = Number(grid[j].value);
      if (isNaN(nextVal)) break;

      if (currentVal === nextVal || currentVal + nextVal === 10) {
        pairs.push([i, j]);
        usedIndices.add(i);
        usedIndices.add(j);
      }
      break; // после первой непустой ячейки останавливаем поиск
    }
  }

  return pairs;
}
