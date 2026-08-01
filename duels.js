const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

let stake = 5;
let duration = 60;
let running = false;
const rivals = ['0x71…92F', '0xAB…110', 'DEGEN_404', 'WHALE_88', '0xFE…C21'];

function updateStake() {
  $('#stakeAmount').textContent = stake;
  $('#duelPot').textContent = stake * 2;
}

$('[data-minus]').addEventListener('click', () => {
  stake = Math.max(1, stake - 1);
  updateStake();
});
$('[data-plus]').addEventListener('click', () => {
  stake = Math.min(100, stake + 1);
  updateStake();
});

$$('[data-duration]').forEach(button => button.addEventListener('click', () => {
  $$('[data-duration]').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  duration = Number(button.dataset.duration);
  $('#duelTimer').textContent = `${duration / 60} MIN`;
}));

$('#findRival').addEventListener('click', () => {
  if (running) return;
  running = true;
  const button = $('#findRival');
  const status = $('#duelStatus');
  button.textContent = 'ПОИСК СОПЕРНИКА…';
  button.disabled = true;
  status.style.color = '';
  status.textContent = 'Сканируем активные лобби…';

  setTimeout(() => {
    $('#rivalName').textContent = rivals[Math.floor(Math.random() * rivals.length)];
    $('.mystery-avatar').textContent = ['T', 'A', 'M', 'N'][Math.floor(Math.random() * 4)];
    button.textContent = 'ДУЭЛЬ ИДЁТ';
    status.textContent = `${$('#duelAsset').value} вошёл в рынок · банк ${stake * 2} USDC`;
    let left = 8;
    $('#duelTimer').textContent = '00:08';
    const round = setInterval(() => {
      left -= 1;
      $('#duelTimer').textContent = `00:${String(left).padStart(2, '0')}`;
      if (left > 0) return;
      clearInterval(round);
      const win = Math.random() > 0.42;
      status.textContent = win ? `ПОБЕДА · демо-банк +${stake * 2} USDC` : 'РАУНД ПРОИГРАН · попробуйте другую позицию';
      status.style.color = win ? 'var(--acid)' : '#ff646c';
      button.textContent = 'СЫГРАТЬ ЕЩЁ ↗';
      button.disabled = false;
      running = false;
    }, 1000);
  }, 1500);
});
