const token = localStorage.getItem('token');
if (!token) window.location.href = '/';

const headers = { Authorization: `Bearer ${token}` };

const cardsEl = document.getElementById('cards');
const lowStockList = document.getElementById('lowStockList');
const expiryList = document.getElementById('expiryList');

document.getElementById('logoutBtn')?.addEventListener('click', () => {
  localStorage.removeItem('token');
  window.location.href = '/';
});

const renderCards = metrics => {
  const cards = [
    ['Total Products', metrics.totalProducts],
    ['Low Stock Items', metrics.lowStockCount],
    ['Today Sales', `₹${metrics.todaySales.total || 0}`],
    ['Today Invoices', metrics.todaySales.invoices || 0],
    ['Today Expenses', `₹${metrics.todayExpenses}`],
    ['Credit Outstanding', `₹${metrics.creditOutstanding}`]
  ];

  cardsEl.innerHTML = cards
    .map(
      ([title, value]) => `
      <div class="col-md-4">
        <div class="card metric-card shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">${title}</h6>
            <h4>${value}</h4>
          </div>
        </div>
      </div>`
    )
    .join('');
};

const renderList = (el, items, mapper) => {
  el.innerHTML = items.length
    ? items.map(item => `<li class="list-group-item">${mapper(item)}</li>`).join('')
    : '<li class="list-group-item text-muted">No alerts</li>';
};

(async () => {
  try {
    const [dashboardRes, alertRes] = await Promise.all([
      fetch('/api/dashboard', { headers }),
      fetch('/api/alerts', { headers })
    ]);

    if (dashboardRes.status === 401 || alertRes.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
      return;
    }

    const dashboard = await dashboardRes.json();
    const alerts = await alertRes.json();

    renderCards(dashboard);
    renderList(lowStockList, alerts.lowStock, item => `${item.name} — stock ${item.stockQty}/${item.reorderLevel}`);
    renderList(
      expiryList,
      alerts.expiringSoon,
      item => `${item.name} — expires ${new Date(item.expiryDate).toLocaleDateString()}`
    );
  } catch (error) {
    cardsEl.innerHTML = `<div class="col-12 text-danger">Failed to load dashboard: ${error.message}</div>`;
  }
})();
