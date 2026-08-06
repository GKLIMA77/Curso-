let items = [
  { id: 1, text: "Leite", done: false },
  { id: 2, text: "Ovos", done: false },
  { id: 3, text: "Pão", done: true },
];
let nextId = 4;

const listEl = document.getElementById('list');
const inputEl = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const toastEl = document.getElementById('toast');
const clearDoneBtn = document.getElementById('clearDone');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const progressPct = document.getElementById('progressPct');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

function updateProgress() {
  const total = items.length;
  const done = items.filter(i => i.done).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  progressFill.style.width = pct + '%';
  progressText.textContent = `${done} de ${total} concluídos`;
  progressPct.textContent = pct + '%';
}

function render() {
  listEl.innerHTML = '';

  if (items.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <span class="emoji">📝</span>
        Sua lista está vazia.<br>Adicione o primeiro item acima!
      </div>`;
    updateProgress();
    return;
  }

  items.forEach(item => {
    const li = document.createElement('li');
    li.className = 'item' + (item.done ? ' done' : '');
    li.dataset.id = item.id;
    li.innerHTML = `
      <button class="check" aria-label="Marcar como concluído">${item.done ? '✓' : ''}</button>
      <span class="item-text"></span>
      <button class="remove-btn" aria-label="Remover item">✕</button>
    `;
    li.querySelector('.item-text').textContent = item.text;
    listEl.appendChild(li);
  });

  updateProgress();
}

function addItem() {
  const text = inputEl.value.trim();
  if (!text) {
    inputEl.focus();
    return;
  }
  items.push({ id: nextId++, text, done: false });
  inputEl.value = '';
  render();
  showToast('Item adicionado ✅');
  inputEl.focus();
}

function toggleDone(id) {
  const item = items.find(i => i.id === id);
  if (!item) return;
  item.done = !item.done;
  render();
}

function removeItem(id, li) {
  const item = items.find(i => i.id === id);
  li.classList.add('removing');
  li.addEventListener('animationend', () => {
    items = items.filter(i => i.id !== id);
    render();
    showToast(`"${item ? item.text : 'Item'}" removido 🗑️`);
  }, { once: true });
}

addBtn.addEventListener('click', addItem);
inputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') addItem();
});

listEl.addEventListener('click', e => {
  const li = e.target.closest('.item');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.classList.contains('check')) {
    toggleDone(id);
  } else if (e.target.classList.contains('remove-btn')) {
    removeItem(id, li);
  }
});

clearDoneBtn.addEventListener('click', () => {
  const hadDone = items.some(i => i.done);
  items = items.filter(i => !i.done);
  render();
  if (hadDone) showToast('Concluídos removidos 🧹');
});

render();
