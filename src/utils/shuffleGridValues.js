export default function shuffleGridValues(grid) {
  // Берём только значения, которые НЕ пустые
  const values = grid.map((cell) => cell.value).filter((v) => v !== '');

  // Перемешиваем эти значения
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }

  // Собираем новый grid,
  // возвращая пустые строки на старые места
  // а все остальные — заменяя перемешанными значениями
  let index = 0;
  const result = grid.map((cell) => {
    if (cell.value === '') {
      return { ...cell }; // пустой — оставляем как есть
    }

    const newValue = values[index];
    index += 1;

    return {
      ...cell,
      value: newValue,
    };
  });

  return result;
}
