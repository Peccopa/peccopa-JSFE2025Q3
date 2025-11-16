export function countPairs(grid) {
  const cols = 9;
  const pairs = [];
  const usedIndices = new Set();

  for (let i = 0; i < grid.length; i++) {
    // если i уже использован — переходим дальше
    if (usedIndices.has(i)) continue;

    const val = grid[i].value;
    if (val === '') continue;

    const currentVal = Number(val);
    if (isNaN(currentVal)) continue;

    let pairFound = false;

    //
    // === Горизонталь: направо ===
    //
    for (let j = i + 1; j < i + cols && j < grid.length; j++) {
      if (grid[j].value === '') continue; // пропускаем пустые
      if (usedIndices.has(j)) break; // если занята — прекращаем поиск

      const nextVal = Number(grid[j].value);
      if (isNaN(nextVal)) break;

      if (currentVal === nextVal || currentVal + nextVal === 10) {
        pairs.push([i, j]);
        usedIndices.add(i);
        usedIndices.add(j);
        pairFound = true;
      }

      break; // после первой непустой — прерываем
    }

    // Если пара найдена по горизонтали — НЕ проверяем вертикаль
    if (pairFound) continue;

    //
    // === Вертикаль: вниз ===
    //
    for (let j = i + cols; j < grid.length; j += cols) {
      if (grid[j].value === '') continue;
      if (usedIndices.has(j)) break;

      const nextVal = Number(grid[j].value);
      if (isNaN(nextVal)) break;

      if (currentVal === nextVal || currentVal + nextVal === 10) {
        pairs.push([i, j]);
        usedIndices.add(i);
        usedIndices.add(j);
        pairFound = true;
      }

      break;
    }
  }

  return pairs;
}
