export default function gameLogic(event, appStoreCopy) {
  const state = appStoreCopy;
  const cell = event.target;
  selectCell(cell);

  console.log(event.target);

  return state;
}

function selectCell(cell) {
  cell.classList.toggle('selected');
}
