export function appReducer(state, action) {
  // получает текущее глобальное состояние и действие из диспктчера
  switch (
    action.type // выбор действия из списка
  ) {
    case 'visible_true':
      return { ...state, visible: true }; // возвращает новый объект состояния в диспетчер
    case 'visible_false':
      return { ...state, visible: false };
    default:
      return state;
  }
}
