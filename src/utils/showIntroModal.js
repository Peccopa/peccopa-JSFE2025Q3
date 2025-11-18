export function showIntroModal() {
  if (localStorage.getItem('introModalAccepted') === 'YES') return;

  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.background = 'rgba(0, 0, 0, 0.35)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = 9999;
  overlay.style.opacity = '0';
  overlay.style.transition = 'opacity 0.25s ease';

  const modal = document.createElement('div');
  modal.style.fontFamily = `'Cinzel', 'Roboto', Verdana, sans-serif`;
  modal.style.background = '#fff';
  modal.style.color = '#000';
  modal.style.padding = '28px 32px';
  modal.style.border = '1px solid black';

  modal.style.maxWidth = '420px';
  modal.style.width = '90%';
  modal.style.transform = 'scale(0.9)';
  modal.style.transition = 'transform 0.25s ease';

  modal.innerHTML = `
    <h2 style="
      margin: 0 0 14px 0;
      font-size: 22px;
      text-align: center;
      font-weight: 600;
    ">Упс...</h2>

    <p style="margin: 0 0 14px 0; font-size: 16px; line-height: 1.45;">
      Если вы это читаете, то, скорей всего, я не успел реализовать:
    </p>

    <ul style="
      margin: 0 0 16px 18px;
      padding: 0;
      font-size: 16px;
      line-height: 1.45;
    ">
      <li> - Условия победы ✔</li>
      <li> - Условия поражения ✔</li>
      <li> - Таблица рекордов ❌</li>
    </ul>

    <p style="margin: 0 0 22px 0; font-size: 16px; line-height: 1.45;">
      Буду признателен, если дадите мне ещё пару дней. Спасибо!
    </p>

    <button id="modal-ok-btn" style="
      width: 100%;
      padding: 12px 0;
      border: none;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;

      background: #000;     /* тёмная кнопка */
      color: #fff;          /* светлый текст */


      transition: transform 0.15s ease, opacity 0.2s ease;
    ">Я подумаю...</button>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    overlay.style.opacity = '1';
    modal.style.transform = 'scale(1)';
  });

  modal.querySelector('#modal-ok-btn').addEventListener('click', () => {
    localStorage.setItem('introModalAccepted', 'YES');

    modal.style.transform = 'scale(0.85)';
    overlay.style.opacity = '0';

    setTimeout(() => overlay.remove(), 230);
  });
}
