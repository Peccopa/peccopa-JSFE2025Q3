import appStore from '../core/appStore';

export function countPairs(grid) {
  const COLS = 9;
  const allPairs = [];

  const normalize = (v) => {
    if (v === '' || v === null || v === undefined) return null;
    const num = Number(v);
    return Number.isFinite(num) ? num : null;
  };

  const n = grid.length;

  for (let i = 0; i < n; i++) {
    const vI = normalize(grid[i].value);
    if (vI == null) continue;

    const row = Math.floor(i / COLS);
    const rowEnd = row * COLS + (COLS - 1);

    //
    // ▶ Горизонталь вправо: ищем *все* возможные пары
    //
    for (let j = i + 1; j <= rowEnd && j < n; j++) {
      const vJ = normalize(grid[j].value);
      if (vJ == null) continue; // пропускаем пустые, путь не блокируется

      // проверяем пару
      if (vI === vJ || vI + vJ === 10) {
        allPairs.push([i, j]);
      }

      // так как это первая непустая справа — горизонтальный поиск на этом заканчивается
      break;
    }

    //
    // ▶ Вертикаль вниз: ищем *все* возможные пары
    //
    for (let j = i + COLS; j < n; j += COLS) {
      const vJ = normalize(grid[j].value);
      if (vJ == null) continue;

      if (vI === vJ || vI + vJ === 10) {
        allPairs.push([i, j]);
      }

      break; // первая непустая — и останов
    }
  }

  console.log(appStore.getState().grid);
  console.log(allPairs);
  return allPairs;
}
