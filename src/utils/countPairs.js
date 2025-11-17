const COLS = 9;

export function countPairs(grid) {
  const pairs = [];

  for (let i = 0; i < grid.length; i++) {
    const first = grid[i];
    if (!first.active || first.value === '') continue;

    for (let j = i + 1; j < grid.length; j++) {
      const second = grid[j];
      if (!second.active || second.value === '') continue;

      if (!isPathClear(grid, i, j)) continue;

      const isPair =
        first.value === second.value ||
        first.value + second.value === 10 ||
        (first.value === 5 && second.value === 5);

      if (isPair) pairs.push([i, j]);
    }
  }

  return pairs;
}

// проверка прямого пути между индексами
function isPathClear(grid, idxA, idxB) {
  const minIdx = Math.min(idxA, idxB);
  const maxIdx = Math.max(idxA, idxB);

  const colA = idxA % COLS;
  const colB = idxB % COLS;

  // Горизонталь: индексы между min и max
  if (colA !== colB) {
    for (let i = minIdx + 1; i < maxIdx; i++) {
      if (grid[i]?.value !== '') return false;
    }
    return true;
  }

  // Вертикаль: элементы в колонке
  if (colA === colB) {
    for (let i = minIdx + COLS; i < maxIdx; i += COLS) {
      if (grid[i]?.value !== '') return false;
    }
    return true;
  }

  return false;
}
