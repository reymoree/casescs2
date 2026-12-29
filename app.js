/* CaseDemo — frontend-only CS2 case site demo */

(function () {
  'use strict';

  // ---------- State ----------
  const state = {
    user: null,          // { login, balance, inventory: [] }
    currentCase: null,
    filter: 'all',
    upgradeFrom: null,
    upgradeTo: null,
    isOpening: false,
  };

  // ---------- Storage ----------
  const STORAGE_USERS = 'casedemo_users';
  const STORAGE_SESSION = 'casedemo_session';

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(STORAGE_USERS)) || {}; }
    catch { return {}; }
  }
  function saveUsers(users) {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
  }
  function getSession() {
    return localStorage.getItem(STORAGE_SESSION);
  }
  function setSession(login) {
    if (login) localStorage.setItem(STORAGE_SESSION, login);
    else localStorage.removeItem(STORAGE_SESSION);
  }

  function ensureUser(login) {
    const users = loadUsers();
    if (!users[login]) {
      users[login] = { login, pass: '', balance: 500, inventory: [] };
      saveUsers(users);
    }
    return users[login];
  }

  function persistUser() {
    if (!state.user) return;
    const users = loadUsers();
    users[state.user.login] = {
      login: state.user.login,
      pass: users[state.user.login]?.pass || '',
      balance: state.user.balance,
      inventory: state.user.inventory,
    };
    saveUsers(users);
  }

  // ---------- Auth ----------
  let authMode = 'login'; // or 'register'

  function showAuthModal() {
    document.getElementById('authModal').classList.add('show');
    document.getElementById('authTitle').textContent = authMode === 'login' ? 'Вход' : 'Регистрация';
    document.getElementById('authSubmit').textContent = authMode === 'login' ? 'Войти' : 'Зарегистрироваться';
    document.getElementById('toggleAuthMode').textContent =
      authMode === 'login' ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти';
  }

  function hideAuthModal() {
    document.getElementById('authModal').classList.remove('show');
    document.getElementById('authForm').reset();
  }

  function doAuth(login, pass) {
    const users = loadUsers();
    if (authMode === 'register') {
      if (users[login]) {
        toast('Такой логин уже занят', 'error');
        return false;
      }
      users[login] = { login, pass, balance: 1000, inventory: [] };
      saveUsers(users);
      toast('Аккаунт создан! +1000 ₽ на старт', 'success');
    } else {
      if (!users[login] || users[login].pass !== pass) {
        toast('Неверный логин или пароль', 'error');
        return false;
      }
    }
    state.user = {
      login: users[login].login,
      balance: users[login].balance,
      inventory: users[login].inventory || [],
    };
    setSession(login);
    updateAuthUI();
    updateBalanceUI();
    hideAuthModal();
    toast(`Добро пожаловать, ${login}!`, 'success');
    return true;
  }

  function logout() {
    state.user = null;
    setSession(null);
    updateAuthUI();
    updateBalanceUI();
    renderInventory();
    renderUpgradeLists();
    toast('Вы вышли', 'success');
  }

  function tryRestoreSession() {
    const login = getSession();
    if (!login) return;
    const users = loadUsers();
    if (users[login]) {
      state.user = {
        login: users[login].login,
        balance: users[login].balance,
        inventory: users[login].inventory || [],
      };
    }
  }

  function updateAuthUI() {
    const area = document.getElementById('authArea');
    if (state.user) {
      area.innerHTML = `
        <div class="user-menu">
          <span class="user-name" title="${escapeHtml(state.user.login)}">${escapeHtml(state.user.login)}</span>
          <button class="btn btn-ghost btn-sm" id="logoutBtn">Выйти</button>
        </div>`;
      document.getElementById('logoutBtn').onclick = logout;
    } else {
      area.innerHTML = `<button class="btn btn-primary" id="loginBtn">Войти</button>`;
      document.getElementById('loginBtn').onclick = () => { authMode = 'login'; showAuthModal(); };
    }
    const hint = document.getElementById('caseHint');
    if (hint) {
      hint.textContent = state.user
        ? 'Выигрыши сохраняются в ваш инвентарь'
        : 'Войдите, чтобы сохранять выигрыши в инвентарь';
    }
  }

  // ---------- Balance ----------
  function updateBalanceUI() {
    const el = document.getElementById('balanceValue');
    const bal = state.user ? state.user.balance : 0;
    el.textContent = formatPrice(bal);
  }

  function addDemoBalance() {
    if (!state.user) {
      toast('Сначала войдите', 'error');
      showAuthModal();
      return;
    }
    state.user.balance += 500;
    persistUser();
    updateBalanceUI();
    toast('+500 ₽ демо-баланса', 'success');
  }

  // ---------- Navigation ----------
  function goPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const pageEl = document.getElementById('page-' + page);
    if (pageEl) pageEl.classList.add('active');
    const nav = document.querySelector(`.nav-link[data-page="${page}"]`);
    if (nav) nav.classList.add('active');

    if (page === 'inventory') renderInventory();
    if (page === 'upgrade') {
      renderUpgradeLists();
      resetUpgradeSlots();
    }
    if (page === 'home') renderCases();
  }

  // ---------- Cases catalog ----------
  function renderCases() {
    const grid = document.getElementById('casesGrid');
    const list = CASES.filter(c => state.filter === 'all' || c.category === state.filter);
    grid.innerHTML = list.map(c => `
      <div class="case-card" data-id="${c.id}">
        <div class="case-card-img">${c.emoji}</div>
        <div class="case-card-body">
          <div class="case-card-name">${escapeHtml(c.name)}</div>
          <div class="case-card-meta">
            <span>${c.items.length} предметов</span>
            <span class="case-card-price">${formatPrice(c.price)}</span>
          </div>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.case-card').forEach(card => {
      card.onclick = () => openCasePage(card.dataset.id);
    });
  }

  function openCasePage(id) {
    const c = CASES.find(x => x.id === id);
    if (!c) return;
    state.currentCase = c;
    document.getElementById('casePreview').textContent = c.emoji;
    document.getElementById('caseTitle').textContent = c.name;
    document.getElementById('casePrice').textContent = formatPrice(c.price);
    document.getElementById('contentsList').innerHTML = c.items.map(it => itemCardHtml(it)).join('');
    goPage('case');
  }

  function itemCardHtml(it) {
    return `
      <div class="item-card rarity-${it.rarity}">
        <div class="item-icon">${it.icon || '📦'}</div>
        <div class="item-name">${escapeHtml(it.name)}</div>
        <div class="item-price">${formatPrice(it.price)}</div>
        <div class="item-chance">${it.chance}%</div>
      </div>`;
  }

  // ---------- Case opening ----------
  function pickWeighted(items) {
    const total = items.reduce((s, it) => s + (RARITY[it.rarity]?.weight || 1), 0);
    let r = Math.random() * total;
    for (const it of items) {
      r -= (RARITY[it.rarity]?.weight || 1);
      if (r <= 0) return it;
    }
    return items[items.length - 1];
  }

  function openCase(fast = false) {
    if (state.isOpening) return;
    if (!state.currentCase) return;

    if (!state.user) {
      toast('Войдите, чтобы открывать кейсы', 'error');
      showAuthModal();
      return;
    }
    if (state.user.balance < state.currentCase.price) {
      toast('Недостаточно баланса. Нажмите «+ Баланс»', 'error');
      return;
    }

    state.user.balance -= state.currentCase.price;
    persistUser();
    updateBalanceUI();

    const won = pickWeighted(state.currentCase.items);
    // clone so inventory has unique ids
    const invItem = {
      id: 'inv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
      name: won.name,
      rarity: won.rarity,
      price: won.price,
      icon: won.icon,
      fromCase: state.currentCase.name,
      openedAt: Date.now(),
    };

    if (fast) {
      state.user.inventory.push(invItem);
      persistUser();
      showResult(invItem, true);
      return;
    }

    state.isOpening = true;
    const overlay = document.getElementById('openingOverlay');
    const reel = document.getElementById('reel');
    const resultEl = document.getElementById('openingResult');
    resultEl.classList.remove('show');
    resultEl.innerHTML = '';

    // Build long reel
    const reelItems = [];
    for (let i = 0; i < 40; i++) {
      reelItems.push(pickWeighted(state.currentCase.items));
    }
    // Put winning item near the end
    const winIndex = 32;
    reelItems[winIndex] = won;

    reel.innerHTML = reelItems.map(it => `
      <div class="reel-item rarity-${it.rarity}">
        <div class="item-icon">${it.icon || '📦'}</div>
        <div class="item-name">${escapeHtml(it.name)}</div>
      </div>
    `).join('');

    overlay.classList.add('show');
    reel.style.transition = 'none';
    reel.style.transform = 'translateX(0)';

    // Force reflow then animate
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const itemWidth = 120;
        const containerWidth = reel.parentElement.offsetWidth;
        const offset = winIndex * itemWidth - (containerWidth / 2) + (itemWidth / 2);
        reel.style.transition = 'transform 4s cubic-bezier(0.15, 0.85, 0.25, 1)';
        reel.style.transform = `translateX(-${offset}px)`;
      });
    });

    setTimeout(() => {
      state.user.inventory.push(invItem);
      persistUser();
      showResult(invItem, false);
      state.isOpening = false;
    }, 4200);
  }

  function showResult(item, isFast) {
    const resultEl = document.getElementById('openingResult');
    resultEl.innerHTML = `
      <div class="won-item">
        <div class="won-icon">${item.icon || '📦'}</div>
        <div class="won-name">${escapeHtml(item.name)}</div>
        <div class="won-price">${formatPrice(item.price)}</div>
      </div>
      <button class="btn btn-primary" id="closeOpening">Забрать</button>
    `;
    resultEl.classList.add('show');
    if (isFast) {
      document.getElementById('openingOverlay').classList.add('show');
    }
    document.getElementById('closeOpening').onclick = () => {
      document.getElementById('openingOverlay').classList.remove('show');
      resultEl.classList.remove('show');
      toast(`Получено: ${item.name}`, 'success');
    };
  }

  // ---------- Inventory ----------
  function renderInventory() {
    const grid = document.getElementById('inventoryGrid');
    const empty = document.getElementById('invEmpty');
    const inv = state.user?.inventory || [];

    document.getElementById('invCount').textContent = `${inv.length} предметов`;
    const total = inv.reduce((s, i) => s + (i.price || 0), 0);
    document.getElementById('invValue').textContent = `~ ${formatPrice(total)}`;

    if (!inv.length) {
      empty.style.display = 'block';
      grid.innerHTML = '';
      return;
    }
    empty.style.display = 'none';
    grid.innerHTML = inv.map(it => `
      <div class="inv-item rarity-${it.rarity}" data-id="${it.id}">
        <div class="item-icon">${it.icon || '📦'}</div>
        <div class="item-name">${escapeHtml(it.name)}</div>
        <div class="item-price">${formatPrice(it.price)}</div>
        <button class="btn btn-ghost sell-btn" data-sell="${it.id}">Продать</button>
      </div>
    `).join('');

    grid.querySelectorAll('[data-sell]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        sellItem(btn.dataset.sell);
      };
    });
  }

  function sellItem(id) {
    if (!state.user) return;
    const idx = state.user.inventory.findIndex(i => i.id === id);
    if (idx < 0) return;
    const item = state.user.inventory[idx];
    state.user.balance += item.price;
    state.user.inventory.splice(idx, 1);
    persistUser();
    updateBalanceUI();
    renderInventory();
    toast(`Продано: ${item.name} (+${formatPrice(item.price)})`, 'success');
  }

  // ---------- Upgrade ----------
  function resetUpgradeSlots() {
    state.upgradeFrom = null;
    state.upgradeTo = null;
    document.getElementById('upgradeFromSlot').innerHTML = '<span class="slot-placeholder">Выберите из инвентаря</span>';
    document.getElementById('upgradeFromSlot').classList.remove('filled');
    document.getElementById('upgradeToSlot').innerHTML = '<span class="slot-placeholder">Выберите цель</span>';
    document.getElementById('upgradeToSlot').classList.remove('filled');
    updateChanceUI();
    document.getElementById('upgradeResult').innerHTML = '';
  }

  function renderUpgradeLists() {
    const fromList = document.getElementById('upgradeFromList');
    const toList = document.getElementById('upgradeToList');
    const inv = state.user?.inventory || [];

    if (!state.user) {
      fromList.innerHTML = '<p class="hint" style="grid-column:1/-1">Войдите, чтобы использовать апгрейд</p>';
      toList.innerHTML = '';
      return;
    }

    fromList.innerHTML = inv.length
      ? inv.map(it => `
          <div class="inv-item rarity-${it.rarity}" data-from="${it.id}" style="cursor:pointer">
            <div class="item-icon">${it.icon || '📦'}</div>
            <div class="item-name">${escapeHtml(it.name)}</div>
            <div class="item-price">${formatPrice(it.price)}</div>
          </div>`).join('')
      : '<p class="hint" style="grid-column:1/-1">Инвентарь пуст</p>';

    toList.innerHTML = UPGRADE_TARGETS.map((t, i) => `
      <div class="inv-item rarity-${t.rarity}" data-to="${i}" style="cursor:pointer">
        <div class="item-icon">${t.icon || '📦'}</div>
        <div class="item-name">${escapeHtml(t.name)}</div>
        <div class="item-price">${formatPrice(t.price)}</div>
      </div>`).join('');

    fromList.querySelectorAll('[data-from]').forEach(el => {
      el.onclick = () => selectFrom(el.dataset.from);
    });
    toList.querySelectorAll('[data-to]').forEach(el => {
      el.onclick = () => selectTo(+el.dataset.to);
    });
  }

  function selectFrom(id) {
    const item = state.user.inventory.find(i => i.id === id);
    if (!item) return;
    state.upgradeFrom = item;
    document.getElementById('upgradeFromSlot').innerHTML = `
      <div class="item-card rarity-${item.rarity}" style="border:none;background:transparent">
        <div class="item-icon">${item.icon || '📦'}</div>
        <div class="item-name">${escapeHtml(item.name)}</div>
        <div class="item-price">${formatPrice(item.price)}</div>
      </div>`;
    document.getElementById('upgradeFromSlot').classList.add('filled');
    updateChanceUI();
  }

  function selectTo(idx) {
    const item = UPGRADE_TARGETS[idx];
    if (!item) return;
    state.upgradeTo = { ...item };
    document.getElementById('upgradeToSlot').innerHTML = `
      <div class="item-card rarity-${item.rarity}" style="border:none;background:transparent">
        <div class="item-icon">${item.icon || '📦'}</div>
        <div class="item-name">${escapeHtml(item.name)}</div>
        <div class="item-price">${formatPrice(item.price)}</div>
      </div>`;
    document.getElementById('upgradeToSlot').classList.add('filled');
    updateChanceUI();
  }

  function calcChance(fromPrice, toPrice) {
    if (!fromPrice || !toPrice || toPrice <= fromPrice) return 0;
    // Simple model: chance = (from / to) * 0.85  (house edge ~15%)
    // Cap between 1% and 75%
    let ch = (fromPrice / toPrice) * 85;
    ch = Math.max(1, Math.min(75, ch));
    return Math.round(ch * 10) / 10;
  }

  function updateChanceUI() {
    const circle = document.getElementById('chanceCircle');
    const val = document.getElementById('chanceValue');
    const btn = document.getElementById('doUpgradeBtn');
    const hint = document.getElementById('upgradeHint');

    if (!state.upgradeFrom || !state.upgradeTo) {
      val.textContent = '0%';
      circle.className = 'chance-circle';
      btn.disabled = true;
      hint.textContent = 'Выберите оба предмета';
      return;
    }
    if (state.upgradeTo.price <= state.upgradeFrom.price) {
      val.textContent = '—';
      circle.className = 'chance-circle';
      btn.disabled = true;
      hint.textContent = 'Цель должна быть дороже';
      return;
    }
    const ch = calcChance(state.upgradeFrom.price, state.upgradeTo.price);
    val.textContent = ch + '%';
    circle.className = 'chance-circle ' + (ch >= 40 ? 'good' : ch >= 15 ? 'mid' : 'low');
    btn.disabled = false;
    hint.textContent = `Шанс ${ch}% · при проигрыше предмет сгорает`;
  }

  function doUpgrade() {
    if (!state.user || !state.upgradeFrom || !state.upgradeTo) return;
    if (state.upgradeTo.price <= state.upgradeFrom.price) return;

    const ch = calcChance(state.upgradeFrom.price, state.upgradeTo.price);
    const roll = Math.random() * 100;
    const win = roll < ch;

    // Remove source item
    const idx = state.user.inventory.findIndex(i => i.id === state.upgradeFrom.id);
    if (idx >= 0) state.user.inventory.splice(idx, 1);

    const resultEl = document.getElementById('upgradeResult');

    if (win) {
      const newItem = {
        id: 'inv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
        name: state.upgradeTo.name,
        rarity: state.upgradeTo.rarity,
        price: state.upgradeTo.price,
        icon: state.upgradeTo.icon,
        fromCase: 'Апгрейд',
        openedAt: Date.now(),
      };
      state.user.inventory.push(newItem);
      resultEl.className = 'upgrade-result win';
      resultEl.textContent = `🎉 Успех! Получен: ${newItem.name}`;
      toast('Апгрейд успешен!', 'success');
    } else {
      resultEl.className = 'upgrade-result lose';
      resultEl.textContent = `💔 Неудача. Предмет сгорел. (выпало ${roll.toFixed(1)}% > ${ch}%)`;
      toast('Апгрейд не удался', 'error');
    }

    persistUser();
    updateBalanceUI();
    resetUpgradeSlots();
    renderUpgradeLists();
  }

  // ---------- Helpers ----------
  function formatPrice(n) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';
  }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function toast(msg, type = '') {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast show ' + type;
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ---------- Init ----------
  function init() {
    tryRestoreSession();
    updateAuthUI();
    updateBalanceUI();
    renderCases();

    // Nav
    document.querySelectorAll('[data-page]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        goPage(el.dataset.page);
      });
    });

    // Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.filter = btn.dataset.filter;
        renderCases();
      });
    });

    // Open case
    document.getElementById('openCaseBtn').onclick = () => openCase(false);
    document.getElementById('openFastBtn').onclick = () => openCase(true);

    // Balance
    document.getElementById('addBalanceBtn').onclick = addDemoBalance;

    // Auth modal
    document.getElementById('closeAuth').onclick = hideAuthModal;
    document.getElementById('toggleAuthMode').onclick = (e) => {
      e.preventDefault();
      authMode = authMode === 'login' ? 'register' : 'login';
      showAuthModal();
    };
    document.getElementById('authForm').onsubmit = (e) => {
      e.preventDefault();
      const login = document.getElementById('authLogin').value.trim();
      const pass = document.getElementById('authPass').value;
      if (!login || !pass) return;
      doAuth(login, pass);
    };
    document.getElementById('authModal').addEventListener('click', (e) => {
      if (e.target.id === 'authModal') hideAuthModal();
    });

    // Upgrade
    document.getElementById('doUpgradeBtn').onclick = doUpgrade;

    // Login button (initial)
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) loginBtn.onclick = () => { authMode = 'login'; showAuthModal(); };
  }

  document.addEventListener('DOMContentLoaded', init);
})();
