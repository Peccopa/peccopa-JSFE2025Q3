// Контекст от webpack
// Создаём контекст для всех .wav файлов в папке
const soundsContext = require.context(
  '../../../public/assets/sounds', // папка
  false, // не ищем в подпапках
  /\.wav$/ // регулярка для файлов
);

export const playlist = soundsContext.keys().reduce((acc, path) => {
  // path: './key_1.wav' -> убираем './' и расширение
  const name = path.replace('./', '').replace('.wav', '');
  acc[name] = soundsContext(path); // импортируем файл
  return acc;
}, {});
