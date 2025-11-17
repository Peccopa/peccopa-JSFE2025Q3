// import appStore from '../core/appStore';

export function countPairs(grid) {
  const COLS = 9;
  const allPairs = [];

  const normalize = (v) => {
    if (v === '' || v === null || v === undefined) return null;
    const num = Number(v);
    return Number.isFinite(num) ? num : null;
  };

  const n = grid.length;

  function pathClear(i1, i2) {
    if (i1 === i2) return false;

    const r1 = Math.floor(i1 / COLS);
    const r2 = Math.floor(i2 / COLS);
    const c1 = i1 % COLS;
    const c2 = i2 % COLS;

    if (r1 === r2) {
      // same row
      const start = Math.min(i1, i2) + 1;
      const end = Math.max(i1, i2);
      return grid.slice(start, end).every((c) => c.value === '');
    }

    if (c1 === c2) {
      // same column
      const startRow = Math.min(r1, r2) + 1;
      const endRow = Math.max(r1, r2);
      for (let r = startRow; r < endRow; r++) {
        const idx = r * COLS + c1;
        if (grid[idx]?.value !== '') return false;
      }
      return true;
    }

    // adjacent rows: wrap case
    if (Math.abs(r1 - r2) === 1) {
      const top = Math.min(i1, i2);
      const bottom = Math.max(i1, i2);

      const topRowEnd = Math.floor(top / COLS) * COLS + (COLS - 1);
      const bottomRowStart = Math.floor(bottom / COLS) * COLS;

      const part1 = grid.slice(top + 1, topRowEnd + 1);
      const part2 = grid.slice(bottomRowStart, bottom);
      return [...part1, ...part2].every((c) => c.value === '');
    }

    return false;
  }

  for (let i = 0; i < n; i++) {
    const vi = normalize(grid[i].value);
    if (vi == null) continue;

    for (let j = i + 1; j < n; j++) {
      const vj = normalize(grid[j].value);
      if (vj == null) continue;

      if (!pathClear(i, j)) continue;

      if (vi === vj || vi + vj === 10) {
        allPairs.push([i, j]);
      }
    }
  }

  // console.log(appStore.getState().grid);
  // console.log(allPairs);
  return allPairs;
}
