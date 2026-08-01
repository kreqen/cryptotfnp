(() => {
  const header = document.querySelector('body > header');
  if (!header) return;
  const page = location.pathname.split('/').pop() || 'index.html';
  const active = page === 'duels.html' ? 'duels' : page === 'help.html' ? 'help' : 'packs';
  header.className = 'app-header';
  header.innerHTML = `
    <a class="logo" href="index.html">NØIR <span>PACKS</span><i>◆</i></a>
    <nav><a class="${active==='packs'?'active':''}" href="index.html">Паки</a><a class="${active==='duels'?'active':''}" href="duels.html">Дуэли</a><a href="duels.html#leaderboard">Лидеры</a><a href="index.html#collection">Награды</a><a href="index.html#activity">Daily</a><a href="help.html#docs">Docs</a><a class="${active==='help'?'active':''}" href="help.html">Помощь</a></nav>
    <div class="header-separator"></div><div class="social-tools"><button data-action="x" title="NØIR в X">𝕏</button><button data-action="github" title="GitHub">GH</button><button data-action="settings" title="Плотный режим">⌁</button></div>
    <button class="contract" data-copy-ca title="Скопировать контракт"><span>CA:</span><b>0xe59e…334c</b><i>□</i></button>
    <div class="header-tools"><button class="square-tool luck" data-action="boost" title="Luck boost">♨</button><button class="square-tool alerts" data-action="alerts" title="Уведомления">◉</button><span class="balance"><i>◇</i><b>0.00</b> USDC</span><span class="balance packs-balance"><i>◆</i><b>0</b> $PACKS</span><span class="balance points"><i>★</i><b>0</b> PTS</span><button class="buy-usdc" data-buy-usdc>◇ Купить USDC</button><button class="connect" data-wallet-open data-global-wallet>◆ Подключить кошелёк</button><button class="hamburger" aria-label="Меню">☰</button></div>`;
  const toast = document.createElement('div'); toast.className = 'terminal-toast'; toast.setAttribute('role','status'); document.body.append(toast);
  let timer; const notify = message => { toast.textContent=message; toast.classList.add('show'); clearTimeout(timer); timer=setTimeout(()=>toast.classList.remove('show'),2200); };
  const menu=header.querySelector('.hamburger'),nav=header.querySelector('nav'); menu.onclick=()=>{menu.classList.toggle('active');nav.classList.toggle('open')}; nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
  header.querySelector('[data-copy-ca]').onclick=async()=>{const address='0xe59e2953334cc000000000000000000000000000';try{await navigator.clipboard.writeText(address);notify('Contract address скопирован')}catch{notify(address)}};
  header.querySelector('[data-buy-usdc]').onclick=()=>notify('Покупка USDC скоро будет доступна');
  header.querySelector('[data-action="settings"]').onclick=()=>{document.body.classList.toggle('compact-mode');notify('Плотность интерфейса изменена')};
  header.querySelector('[data-action="boost"]').onclick=()=>notify('Luck boost: подключите NØIR PASS');
  header.querySelector('[data-action="alerts"]').onclick=e=>{e.currentTarget.classList.toggle('enabled');notify(e.currentTarget.classList.contains('enabled')?'Уведомления включены':'Уведомления выключены')};
  ['x','github'].forEach(a=>header.querySelector(`[data-action="${a}"]`).onclick=()=>notify(`${a.toUpperCase()} · ссылка появится после запуска`));
  const connect=header.querySelector('[data-global-wallet]'); if(active!=='packs') connect.onclick=async()=>{if(!window.ethereum){notify('EVM-кошелёк не найден');return}try{const a=await window.ethereum.request({method:'eth_requestAccounts'});connect.textContent=`● ${a[0].slice(0,6)}…${a[0].slice(-4)}`;notify('Кошелёк подключён')}catch{notify('Подключение отменено')}};
})();
