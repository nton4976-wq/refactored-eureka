const APP_CONFIG = {
  appTitle: 'Everyday Services Management System',
  appsScriptUrl: 'https://script.google.com/macros/s/AKfycbyzSrkjSH84Uw6DEgjHaWtx5g88RNNoF749MaiBdp6rJFoyVobld_yjQuJVj23eLu05Mg/exec', // paste your deployed Apps Script /exec URL here
  storageKey: 'everyday-services-sheet-v3',
  pageSize: 10,
  cacheTTLms: 1000 * 60 * 60 * 6,
  googleDrive: {
    yearbookFolderUrl: 'https://drive.google.com/drive/folders/1H28HLRlH-89Cif4uvANOjZ3Ldm0qoMe8?usp=sharing',
    pictureFramesFolderUrl: 'https://drive.google.com/drive/folders/1qAjSbJhkwf93bhVPFefXHH8L22dKUwdF?usp=sharing'
  }
};

const VIEWS = {
  dashboard: 'Dashboard',
  clearance: 'Clearance',
  yearbook: 'Yearbook',
  pictureFrames: 'Picture Frames',
  alumni: 'Alumni Directory'
};

const TABLE_COLUMNS = {
  clearance: [
    { key: 'no', label: 'No' },
    { key: 'lastname', label: 'Lastname' },
    { key: 'firstname', label: 'Firstname' },
    { key: 'middlename', label: 'Middlename' },
    { key: 'batch', label: 'Batch' },
    { key: 'signedDate', label: 'Signed Date' },
    { key: 'actions', label: 'Actions' }
  ],
  yearbook: [
    { key: 'no', label: 'No' },
    { key: 'lastname', label: 'Lastname' },
    { key: 'firstname', label: 'Firstname' },
    { key: 'middlename', label: 'Middlename' },
    { key: 'batch', label: 'Batch' },
    { key: 'documentation', label: 'Documentation' },
    { key: 'claimedDate', label: 'Claimed Date' },
    { key: 'actions', label: 'Actions' }
  ],
  pictureFrames: [
    { key: 'no', label: 'No' },
    { key: 'lastname', label: 'Lastname' },
    { key: 'firstname', label: 'Firstname' },
    { key: 'middlename', label: 'Middlename' },
    { key: 'batch', label: 'Batch' },
    { key: 'documentation', label: 'Documentation' },
    { key: 'claimedDate', label: 'Claimed Date' },
    { key: 'actions', label: 'Actions' }
  ],
  alumni: [
    { key: 'no', label: 'No' },
    { key: 'lastname', label: 'Lastname' },
    { key: 'firstname', label: 'Firstname' },
    { key: 'middlename', label: 'Middlename' },
    { key: 'gender', label: 'Gender' },
    { key: 'birthday', label: 'Birthday' },
    { key: 'address', label: 'Address' },
    { key: 'email', label: 'Email' },
    { key: 'contact', label: 'Contact' },
    { key: 'postion', label: 'Postion' },
    { key: 'work', label: 'Work' },
    { key: 'location', label: 'Location' },
    { key: 'actions', label: 'Actions' }
  ]
};

const FORM_SCHEMAS = {
  clearance: [
    { key: 'firstname', label: 'Firstname', type: 'text', required: true },
    { key: 'middlename', label: 'Middlename', type: 'text' },
    { key: 'lastname', label: 'Lastname', type: 'text', required: true },
    { key: 'batch', label: 'Batch', type: 'text', required: true, placeholder: 'e.g. 2025' },
    { key: 'signedDate', label: 'Signed Date', type: 'date', required: true }
  ],
  yearbook: [
    { key: 'firstname', label: 'Firstname', type: 'text', required: true },
    { key: 'middlename', label: 'Middlename', type: 'text' },
    { key: 'lastname', label: 'Lastname', type: 'text', required: true },
    { key: 'batch', label: 'Batch', type: 'text', required: true },
    { key: 'claimedDate', label: 'Claimed Date', type: 'date', required: true },
    { key: 'driveUploadShortcut', label: 'Google Drive Upload', type: 'driveShortcut', save: false },
    { key: 'documentationSuggestedName', label: 'Suggested Filename', type: 'readonly-text', save: false, placeholder: 'Fill in the name and claimed date first' },
    { key: 'documentationFileName', label: 'Documentation File Name', type: 'text', placeholder: 'This can stay blank and will be auto-suggested' },
    { key: 'documentationDriveLink', label: 'Documentation Drive Link', type: 'url', placeholder: 'Paste the Google Drive file link here' }
  ],
  pictureFrames: [
    { key: 'firstname', label: 'Firstname', type: 'text', required: true },
    { key: 'middlename', label: 'Middlename', type: 'text' },
    { key: 'lastname', label: 'Lastname', type: 'text', required: true },
    { key: 'batch', label: 'Batch', type: 'text', required: true },
    { key: 'claimedDate', label: 'Claimed Date', type: 'date', required: true },
    { key: 'driveUploadShortcut', label: 'Google Drive Upload', type: 'driveShortcut', save: false },
    { key: 'documentationSuggestedName', label: 'Suggested Filename', type: 'readonly-text', save: false, placeholder: 'Fill in the name and claimed date first' },
    { key: 'documentationFileName', label: 'Documentation File Name', type: 'text', placeholder: 'This can stay blank and will be auto-suggested' },
    { key: 'documentationDriveLink', label: 'Documentation Drive Link', type: 'url', placeholder: 'Paste the Google Drive file link here' }
  ],
  alumni: [
    { key: 'lastname', label: 'Lastname', type: 'text', required: true },
    { key: 'firstname', label: 'Firstname', type: 'text', required: true },
    { key: 'middlename', label: 'Middlename', type: 'text' },
    { key: 'gender', label: 'Gender', type: 'select', options: ['', 'Male', 'Female', 'Prefer not to say'] },
    { key: 'birthday', label: 'Birthday', type: 'date' },
    { key: 'address', label: 'Address', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'contact', label: 'Contact', type: 'text', placeholder: '11-digit mobile number' },
    { key: 'postion', label: 'Postion', type: 'text' },
    { key: 'work', label: 'Work', type: 'text' },
    { key: 'location', label: 'Location', type: 'text' },
    { key: 'yearGraduated', label: 'Year Graduated', type: 'text' },
    { key: 'campusCollege', label: 'Campus / College', type: 'text' },
    { key: 'course', label: 'Course', type: 'text' },
    { key: 'major', label: 'Major', type: 'text' },
    { key: 'semGraduated', label: 'Sem Graduated', type: 'select', options: ['', '1st Sem', '2nd Sem', 'Intersem'] }
  ]
};

const PAGE_STATE_DEFAULT = {
  dashboard: { month: 'all', year: 'all', category: 'all' },
  clearance: { page: 1, pageSize: APP_CONFIG.pageSize, filters: { batch: 'all', year: 'all' } },
  yearbook: { page: 1, pageSize: APP_CONFIG.pageSize, filters: { batch: 'all', year: 'all' } },
  pictureFrames: { page: 1, pageSize: APP_CONFIG.pageSize, filters: { batch: 'all', year: 'all' } },
  alumni: { page: 1, pageSize: APP_CONFIG.pageSize, filters: { campusCollege: 'all', course: 'all' } }
};

const state = {
  currentView: 'dashboard',
  globalSearch: '',
  pageState: loadPageState(),
  dataset: emptyDataset(),
  loadedAt: null,
  connection: { ok: false, message: 'Not connected yet.' },
  isLoading: false
};

document.addEventListener('DOMContentLoaded', init);

async function init() {
  bindStaticEvents();
  renderTableHeaders();
  setModeBadge('warning', 'Checking connection…');
  await loadData();
  hydrateControls();
  renderAll();
}

function bindStaticEvents() {
  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('toggleSidebarBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  document.getElementById('globalSearchInput').addEventListener('input', (e) => {
    state.globalSearch = safeStr(e.target.value).toLowerCase();
    resetPagesForSearch();
    renderAll();
  });

  document.getElementById('dashboardMonthFilter').addEventListener('change', (e) => {
    state.pageState.dashboard.month = e.target.value;
    persistPageState();
    renderDashboard();
  });

  document.getElementById('dashboardYearFilter').addEventListener('change', (e) => {
    state.pageState.dashboard.year = e.target.value;
    persistPageState();
    renderDashboard();
  });

  document.getElementById('dashboardCategoryFilter').addEventListener('change', (e) => {
    state.pageState.dashboard.category = e.target.value;
    persistPageState();
    renderDashboard();
  });

  document.querySelectorAll('[data-filter-view]').forEach((select) => {
    select.addEventListener('change', (e) => {
      const view = e.target.dataset.filterView;
      const key = e.target.dataset.filterKey;
      state.pageState[view].filters[key] = e.target.value;
      state.pageState[view].page = 1;
      persistPageState();
      renderTable(view);
      renderDashboard();
    });
  });

  document.querySelectorAll('[data-page-size-view]').forEach((select) => {
    select.addEventListener('change', (e) => {
      const view = e.target.dataset.pageSizeView;
      state.pageState[view].pageSize = Number(e.target.value) || APP_CONFIG.pageSize;
      state.pageState[view].page = 1;
      persistPageState();
      renderTable(view);
    });
  });

  document.querySelectorAll('[data-open-form]').forEach((btn) => {
    btn.addEventListener('click', () => openRecordModal(btn.dataset.openForm));
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('cancelModalBtn').addEventListener('click', closeModal);
  document.getElementById('recordModal').addEventListener('click', (e) => {
    if (e.target.id === 'recordModal') closeModal();
  });

  document.getElementById('recordForm').addEventListener('submit', handleRecordSubmit);
  document.getElementById('recordForm').addEventListener('input', syncDriveSuggestionFromForm);

  document.getElementById('syncAllBtn').addEventListener('click', async () => {
    await loadData(true);
    hydrateControls();
    renderAll();
    showToast('Sync complete', 'Latest data was loaded from Google Sheets.');
  });

  document.getElementById('clearCacheBtn').addEventListener('click', () => {
    clearDatasetCache();
    showToast('Cache cleared', 'The next sync will use a fresh Google Sheets load.');
  });

  document.getElementById('openYearbookDriveBtn').addEventListener('click', () => openDriveUploadFolder('yearbook', { fromSidebar: true }));
  document.getElementById('openPictureDriveBtn').addEventListener('click', () => openDriveUploadFolder('pictureFrames', { fromSidebar: true }));
}

function emptyDataset() {
  return {
    clearance: [],
    yearbook: [],
    pictureFrames: [],
    alumni: []
  };
}

function setModeBadge(kind = 'success', text = 'Ready') {
  const badge = document.getElementById('modeBadge');
  badge.className = 'badge';
  badge.classList.add(kind === 'danger' ? 'badge-danger' : kind === 'warning' ? 'badge-warning' : 'badge-success');
  badge.textContent = 'GOOGLE SHEETS';
  document.getElementById('connectionText').textContent = text;
}

function switchView(view) {
  state.currentView = view;
  document.querySelectorAll('.nav-link').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === view));
  document.querySelectorAll('.view').forEach((panel) => panel.classList.toggle('active', panel.id === `view-${view}`));
  document.getElementById('pageTitle').textContent = VIEWS[view];
  document.getElementById('pageSubtitle').textContent = getSubtitle(view);
  document.getElementById('sidebar').classList.remove('open');
}

function getSubtitle(view) {
  const subtitles = {
    dashboard: 'Monitor totals, category breakdowns, and recent service records.',
    clearance: 'Manage signed clearance records.',
    yearbook: 'Manage yearbook claims and linked documentation.',
    pictureFrames: 'Manage picture frame claims and linked documentation.',
    alumni: 'Browse and maintain the alumni directory.'
  };
  return subtitles[view] || '';
}

function renderTableHeaders() {
  Object.keys(TABLE_COLUMNS).forEach((view) => {
    const thead = document.getElementById(`thead-${view}`);
    thead.innerHTML = `<tr>${TABLE_COLUMNS[view].map((col) => `<th>${col.label}</th>`).join('')}</tr>`;
  });
}

async function loadData(forceRefresh = false) {
  if (!APP_CONFIG.appsScriptUrl) {
    const cached = getCachedDataset();
    if (cached) {
      state.dataset = normalizeBootstrapPayload(cached.dataset);
      state.loadedAt = cached.loadedAt;
      state.connection = { ok: false, message: 'Apps Script URL missing. Showing last cached data.' };
      refreshStatusText();
      setModeBadge('warning', 'Apps Script URL missing');
      return;
    }
    state.dataset = emptyDataset();
    state.loadedAt = null;
    state.connection = { ok: false, message: 'Apps Script URL missing.' };
    refreshStatusText();
    setModeBadge('warning', 'Apps Script URL missing');
    return;
  }

  if (!forceRefresh) {
    const cached = getCachedDataset();
    if (cached) {
      state.dataset = normalizeBootstrapPayload(cached.dataset);
      state.loadedAt = cached.loadedAt;
      state.connection = { ok: true, message: 'Using cached sheet data.' };
      refreshStatusText();
      setModeBadge('success', 'Using cached sheet data');
      return;
    }
  }

  state.isLoading = true;
  renderLoadingState();

  try {
    const payload = await fetchJson('GET', { action: 'bootstrap' });
    const dataset = normalizeBootstrapPayload(payload);
    state.dataset = dataset;
    state.loadedAt = payload.loadedAt || new Date().toISOString();
    state.connection = { ok: true, message: 'Connected to Google Sheets.' };
    saveDatasetCache();
    refreshStatusText();
    setModeBadge('success', 'Connected to Google Sheets');
  } catch (error) {
    console.error(error);
    const cached = getCachedDataset();
    if (cached) {
      state.dataset = normalizeBootstrapPayload(cached.dataset);
      state.loadedAt = cached.loadedAt;
      state.connection = { ok: false, message: 'Live load failed. Using cached data.' };
      setModeBadge('warning', 'Live load failed, using cache');
      refreshStatusText();
      showToast('Sheet load failed', 'Using the last cached data instead.');
    } else {
      state.dataset = emptyDataset();
      state.loadedAt = null;
      state.connection = { ok: false, message: error.message || 'Could not load Google Sheets data.' };
      setModeBadge('danger', 'Connection failed');
      refreshStatusText();
      showToast('Connection failed', 'Check your Apps Script deployment URL and permissions.');
    }
  } finally {
    state.isLoading = false;
  }
}

function normalizeBootstrapPayload(payload) {
  return {
    clearance: normalizeRowsArray(payload?.clearance || []),
    yearbook: normalizeRowsArray(payload?.yearbook || []),
    pictureFrames: normalizeRowsArray(payload?.pictureFrames || []),
    alumni: normalizeRowsArray(payload?.alumni || [])
  };
}

function normalizeRowsArray(rows) {
  return rows.map((row) => ({
    id: row.id || createId(),
    ...row
  }));
}

async function fetchJson(method, paramsOrBody) {
  const url = APP_CONFIG.appsScriptUrl.trim();
  if (!url) throw new Error('Apps Script URL is missing.');

  if (method === 'GET') {
    const qs = new URLSearchParams({ ...paramsOrBody, _: Date.now().toString() }).toString();
    const response = await fetch(`${url}?${qs}`, { method: 'GET', cache: 'no-store' });
    const json = await response.json();
    if (!json.success) throw new Error(json.message || 'Google Sheets bootstrap failed.');
    return json;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(paramsOrBody)
  });
  const json = await response.json();
  if (!json.success) throw new Error(json.message || 'Google Sheets request failed.');
  return json;
}

function saveDatasetCache() {
  localStorage.setItem(`${APP_CONFIG.storageKey}-cache`, JSON.stringify({
    loadedAt: state.loadedAt || new Date().toISOString(),
    dataset: state.dataset
  }));
}

function getCachedDataset() {
  const raw = localStorage.getItem(`${APP_CONFIG.storageKey}-cache`);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    const loadedAt = parsed.loadedAt ? new Date(parsed.loadedAt).getTime() : 0;
    if (!loadedAt || Number.isNaN(loadedAt)) return null;
    if ((Date.now() - loadedAt) > APP_CONFIG.cacheTTLms) return null;
    return parsed;
  } catch (error) {
    console.warn('Invalid cache', error);
    return null;
  }
}

function clearDatasetCache() {
  localStorage.removeItem(`${APP_CONFIG.storageKey}-cache`);
}

function hydrateControls() {
  hydrateDashboardFilters();
  hydrateTableFilters();
  hydratePageSizes();
  refreshStatusText();
  updateDriveStatus();
}

function refreshStatusText() {
  document.getElementById('connectionText').textContent = state.connection.message || 'Ready';
  document.getElementById('lastSyncText').textContent = `Last sync: ${state.loadedAt ? formatDateTime(state.loadedAt) : '—'}`;
}

function hydrateDashboardFilters() {
  const allRecords = getAllServiceRecords();
  const years = uniqueValues(allRecords.map((item) => getYearFromRecord(item)).filter(Boolean)).sort(compareLoose).reverse();

  const monthSelect = document.getElementById('dashboardMonthFilter');
  const yearSelect = document.getElementById('dashboardYearFilter');
  const categorySelect = document.getElementById('dashboardCategoryFilter');

  monthSelect.innerHTML = renderOptions(['all', ...Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'))], 'All Months', monthLabel);
  yearSelect.innerHTML = renderOptions(['all', ...years], 'All Years');
  categorySelect.innerHTML = renderOptions(['all', 'clearance', 'yearbook', 'pictureFrames', 'alumni'], 'All Categories', categoryLabel);

  monthSelect.value = normalizeFilterValue(monthSelect, state.pageState.dashboard.month);
  yearSelect.value = normalizeFilterValue(yearSelect, state.pageState.dashboard.year);
  categorySelect.value = normalizeFilterValue(categorySelect, state.pageState.dashboard.category);
}

function hydrateTableFilters() {
  ['clearance', 'yearbook', 'pictureFrames'].forEach((view) => {
    hydrateSelect(
      document.querySelector(`[data-filter-view="${view}"][data-filter-key="batch"]`),
      ['all', ...uniqueValues(state.dataset[view].map((row) => safeStr(row.batch))).sort(compareLoose)],
      'All Batches'
    );

    hydrateSelect(
      document.querySelector(`[data-filter-view="${view}"][data-filter-key="year"]`),
      ['all', ...uniqueValues(state.dataset[view].map((row) => getYearFromRecord(row)).filter(Boolean)).sort(compareLoose).reverse()],
      'All Years'
    );
  });

  hydrateSelect(
    document.querySelector('[data-filter-view="alumni"][data-filter-key="campusCollege"]'),
    ['all', ...uniqueValues(state.dataset.alumni.map((row) => safeStr(row.campusCollege))).sort(compareLoose)],
    'All Campus / College'
  );

  hydrateSelect(
    document.querySelector('[data-filter-view="alumni"][data-filter-key="course"]'),
    ['all', ...uniqueValues(state.dataset.alumni.map((row) => safeStr(row.course))).sort(compareLoose)],
    'All Courses'
  );

  document.querySelectorAll('[data-filter-view]').forEach((select) => {
    const view = select.dataset.filterView;
    const key = select.dataset.filterKey;
    select.value = normalizeFilterValue(select, state.pageState[view].filters[key]);
    state.pageState[view].filters[key] = select.value;
  });
}

function hydratePageSizes() {
  document.querySelectorAll('[data-page-size-view]').forEach((select) => {
    const view = select.dataset.pageSizeView;
    select.value = String(state.pageState[view].pageSize || APP_CONFIG.pageSize);
  });
}

function hydrateSelect(select, values, defaultLabel) {
  if (!select) return;
  select.innerHTML = renderOptions(values, defaultLabel);
}

function renderOptions(values, defaultLabel, labelFn = (value) => value) {
  return values.map((value) => {
    const label = value === 'all' ? defaultLabel : labelFn(value);
    return `<option value="${escapeHtml(String(value))}">${escapeHtml(String(label))}</option>`;
  }).join('');
}

function normalizeFilterValue(select, value) {
  const normalized = value || 'all';
  const options = Array.from(select.options).map((option) => option.value);
  return options.includes(normalized) ? normalized : 'all';
}

function monthLabel(value) {
  if (value === 'all') return 'All Months';
  return new Date(`2026-${value}-01`).toLocaleString(undefined, { month: 'long' });
}

function categoryLabel(value) {
  return value === 'pictureFrames' ? 'Picture Frames' : capitalizeWords(value.replace(/([A-Z])/g, ' $1'));
}

function renderAll() {
  renderDashboard();
  renderTable('clearance');
  renderTable('yearbook');
  renderTable('pictureFrames');
  renderTable('alumni');
}

function renderLoadingState() {
  ['clearance', 'yearbook', 'pictureFrames', 'alumni'].forEach((view) => {
    const tbody = document.getElementById(`tbody-${view}`);
    const footer = document.getElementById(`footer-${view}`);
    if (tbody) {
      tbody.innerHTML = `<tr><td colspan="${TABLE_COLUMNS[view].length}"><div class="loading-state">Loading Google Sheets data…</div></td></tr>`;
    }
    if (footer) footer.innerHTML = '';
  });
}

function renderDashboard() {
  hydrateDashboardFilters();
  const records = getFilteredDashboardRecords();
  const serviceTransactions = records.filter((row) => ['clearance', 'yearbook', 'pictureFrames'].includes(row.serviceType));

  const cards = [
    { label: 'Total Service Transactions', value: serviceTransactions.length, note: 'Clearance, Yearbook, and Picture Frames' },
    { label: 'Clearance', value: records.filter((row) => row.serviceType === 'clearance').length, note: 'Signed records' },
    { label: 'Yearbook', value: records.filter((row) => row.serviceType === 'yearbook').length, note: 'Claimed records' },
    { label: 'Picture Frames', value: records.filter((row) => row.serviceType === 'pictureFrames').length, note: 'Claimed records' },
    { label: 'Alumni Directory', value: records.filter((row) => row.serviceType === 'alumni').length, note: 'Directory records' }
  ];

  document.getElementById('dashboardStats').innerHTML = cards.map((card) => `
    <article class="stat-card">
      <p>${escapeHtml(card.label)}</p>
      <h3>${card.value}</h3>
      <small>${escapeHtml(card.note)}</small>
    </article>
  `).join('');

  const breakdownTargets = [
    { key: 'clearance', label: 'Clearance' },
    { key: 'yearbook', label: 'Yearbook' },
    { key: 'pictureFrames', label: 'Picture Frames' },
    { key: 'alumni', label: 'Alumni Directory' }
  ];

  document.getElementById('breakdownList').innerHTML = breakdownTargets.map((item) => {
    const total = records.filter((row) => row.serviceType === item.key).length;
    return `
      <div class="breakdown-item">
        <div>
          <strong>${escapeHtml(item.label)}</strong>
          <span>Records under this category</span>
        </div>
        <span class="badge badge-soft">${total}</span>
      </div>
    `;
  }).join('');

  const recent = [...records]
    .sort((a, b) => new Date(getRecordDate(b) || 0) - new Date(getRecordDate(a) || 0))
    .slice(0, 8);

  document.getElementById('recentActivity').innerHTML = recent.length ? recent.map((item) => `
    <div class="activity-item">
      <strong>${escapeHtml(getFullName(item))}</strong>
      <p>${escapeHtml(categoryLabel(item.serviceType))} • ${escapeHtml(formatDate(getRecordDate(item)) || 'No date')}</p>
    </div>
  `).join('') : '<div class="empty-state">No records available for the selected dashboard filters.</div>';
}

function getFilteredDashboardRecords() {
  const month = state.pageState.dashboard.month;
  const year = state.pageState.dashboard.year;
  const category = state.pageState.dashboard.category;

  return getAllServiceRecords().filter((record) => {
    const rawDate = getRecordDate(record);
    const parsedDate = rawDate ? new Date(rawDate) : null;
    const recordMonth = parsedDate && !Number.isNaN(parsedDate.getTime()) ? String(parsedDate.getMonth() + 1).padStart(2, '0') : '';
    const recordYear = parsedDate && !Number.isNaN(parsedDate.getTime()) ? String(parsedDate.getFullYear()) : getYearFromRecord(record);
    const matchesMonth = month === 'all' || recordMonth === month;
    const matchesYear = year === 'all' || recordYear === year;
    const matchesCategory = category === 'all' || record.serviceType === category;
    return matchesMonth && matchesYear && matchesCategory && matchesGlobalSearch(record);
  });
}

function getAllServiceRecords() {
  return [
    ...state.dataset.clearance.map((row) => ({ ...row, serviceType: 'clearance' })),
    ...state.dataset.yearbook.map((row) => ({ ...row, serviceType: 'yearbook' })),
    ...state.dataset.pictureFrames.map((row) => ({ ...row, serviceType: 'pictureFrames' })),
    ...state.dataset.alumni.map((row) => ({ ...row, serviceType: 'alumni' }))
  ];
}

function renderTable(view) {
  const tbody = document.getElementById(`tbody-${view}`);
  const footer = document.getElementById(`footer-${view}`);

  const filtered = getVisibleRows(view);
  const pageSize = Number(state.pageState[view].pageSize || APP_CONFIG.pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (state.pageState[view].page > totalPages) state.pageState[view].page = totalPages;

  const page = state.pageState[view].page;
  const start = (page - 1) * pageSize;
  const pageRows = filtered.slice(start, start + pageSize);

  tbody.innerHTML = pageRows.length ? pageRows.map((row, index) => renderRow(view, row, start + index + 1)).join('') : `
    <tr><td colspan="${TABLE_COLUMNS[view].length}"><div class="empty-state">No matching records found.</div></td></tr>
  `;

  footer.innerHTML = `
    <div class="meta-text">Showing ${filtered.length ? start + 1 : 0}–${Math.min(start + pageRows.length, filtered.length)} of ${filtered.length} record(s)</div>
    <div class="pagination">
      <button class="page-chip" type="button" ${page <= 1 ? 'disabled' : ''} data-page-nav="${view}" data-page="${page - 1}">Prev</button>
      ${buildPageButtons(totalPages, page, view)}
      <button class="page-chip" type="button" ${page >= totalPages ? 'disabled' : ''} data-page-nav="${view}" data-page="${page + 1}">Next</button>
    </div>
  `;

  footer.querySelectorAll('[data-page-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pageState[view].page = Number(btn.dataset.page);
      persistPageState();
      renderTable(view);
    });
  });

  persistPageState();
}

function buildPageButtons(totalPages, page, view) {
  const buttons = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let num = start; num <= end; num += 1) {
    buttons.push(`<button class="page-chip ${num === page ? 'active' : ''}" type="button" data-page-nav="${view}" data-page="${num}">${num}</button>`);
  }
  return buttons.join('');
}

function getVisibleRows(view) {
  const rows = [...state.dataset[view]];
  const filters = state.pageState[view].filters;
  return rows
    .filter((row) => matchesViewFilters(view, row, filters))
    .filter(matchesGlobalSearch)
    .sort(compareRecordsAlphabetically);
}

function matchesViewFilters(view, row, filters) {
  if (view === 'alumni') {
    const matchesCampus = filters.campusCollege === 'all' || safeStr(row.campusCollege) === filters.campusCollege;
    const matchesCourse = filters.course === 'all' || safeStr(row.course) === filters.course;
    return matchesCampus && matchesCourse;
  }

  const matchesBatch = filters.batch === 'all' || safeStr(row.batch) === filters.batch;
  const matchesYear = filters.year === 'all' || getYearFromRecord(row) === filters.year;
  return matchesBatch && matchesYear;
}

function matchesGlobalSearch(row) {
  if (!state.globalSearch) return true;
  const haystack = Object.values(row)
    .filter((value) => value != null && typeof value !== 'object')
    .join(' ')
    .toLowerCase();
  return haystack.includes(state.globalSearch);
}

function compareRecordsAlphabetically(a, b) {
  const byLast = compareLoose(safeStr(a.lastname), safeStr(b.lastname));
  if (byLast !== 0) return byLast;
  const byFirst = compareLoose(safeStr(a.firstname), safeStr(b.firstname));
  if (byFirst !== 0) return byFirst;
  return compareLoose(safeStr(a.middlename), safeStr(b.middlename));
}

function compareLoose(a, b) {
  return String(a || '').localeCompare(String(b || ''), undefined, { sensitivity: 'base', numeric: true });
}

function renderRow(view, row, no) {
  const cells = TABLE_COLUMNS[view].map((col) => renderCell(view, col.key, row, no)).join('');
  return `<tr>${cells}</tr>`;
}

function renderCell(view, key, row, no) {
  if (key === 'no') return `<td>${no}</td>`;

  if (key === 'actions') {
    return `<td><div class="row-actions"><button class="inline-btn" type="button" onclick="editRecord('${view}','${row.id}')">Edit</button><button class="inline-btn danger" type="button" onclick="deleteRecord('${view}','${row.id}')">Delete</button></div></td>`;
  }

  if (key === 'documentation') {
    const file = row.documentationFileName || 'No file name';
    const source = row.documentationSource ? `Source: ${row.documentationSource}` : 'Source: google-drive-link';
    const path = row.documentationPath || row.documentationDriveLink || 'No Drive link yet';
    const driveLink = sanitizeUrl(row.documentationDriveLink);
    return `<td><span class="cell-title">${escapeHtml(file)}</span><span class="cell-sub">${escapeHtml(source)}</span><span class="cell-sub">${escapeHtml(path)}</span>${driveLink ? `<a class="file-link" href="${escapeHtml(driveLink)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-google-drive"></i> Open Drive File</a>` : ''}</td>`;
  }

  const value = ['claimedDate', 'signedDate', 'birthday'].includes(key) ? formatDate(row[key]) : row[key];
  return `<td>${escapeHtml(value || '')}</td>`;
}

function openRecordModal(view, recordId = '') {
  const record = recordId ? state.dataset[view].find((item) => item.id === recordId) : null;
  document.getElementById('formView').value = view;
  document.getElementById('recordId').value = record?.id || '';
  document.getElementById('modalTitle').textContent = `${record ? 'Edit' : 'Add'} ${VIEWS[view]}`;
  document.getElementById('modalSubtitle').textContent = record ? 'Update the selected record.' : 'Enter the required information.';

  document.getElementById('modalNoteText').textContent = ['yearbook', 'pictureFrames'].includes(view)
    ? 'Open the Google Drive folder, upload the picture, copy the Drive link, then save the record.'
    : 'Save goes directly to Google Sheets. The browser cache only stores the last successful load for faster reloads.';

  document.getElementById('formFields').innerHTML = FORM_SCHEMAS[view].map((field) => renderFormField(field, record, view)).join('');
  document.getElementById('recordModal').classList.add('open');
  syncDriveSuggestionFromForm();
}

function renderFormField(field, record, view) {
  const value = record?.[field.key] || '';

  if (field.type === 'driveShortcut') {
    const ready = Boolean(getDriveFolderUrl(view));
    return `
      <div class="upload-shortcut-card">
        <strong>${escapeHtml(field.label)}</strong>
        <p>${ready ? 'Open the configured Google Drive folder. The suggested filename below helps you rename the uploaded picture before saving the record.' : 'Set the Drive folder link in script.js first.'}</p>
        <div class="upload-shortcut-actions">
          <button class="secondary-btn" type="button" onclick="openDriveUploadFolder('${view}')"><i class="fa-brands fa-google-drive"></i> Open Google Drive Upload Folder</button>
        </div>
      </div>
    `;
  }

  if (field.type === 'readonly-text') {
    return `
      <label class="field">
        <span>${escapeHtml(field.label)}</span>
        <input class="readonly-input" type="text" id="${field.key}" value="${escapeHtml(value || field.placeholder || '')}" readonly />
        <small class="field-hint">Copy this as the file name when uploading the image to Google Drive.</small>
      </label>
    `;
  }

  if (field.type === 'select') {
    return `
      <label class="field">
        <span>${escapeHtml(field.label)}${field.required ? ' *' : ''}</span>
        <select name="${field.key}" ${field.required ? 'required' : ''}>
          ${(field.options || []).map((option) => `<option value="${escapeHtml(option)}" ${String(value) === String(option) ? 'selected' : ''}>${escapeHtml(option || 'Select')}</option>`).join('')}
        </select>
      </label>
    `;
  }

  return `
    <label class="field">
      <span>${escapeHtml(field.label)}${field.required ? ' *' : ''}</span>
      <input type="${field.type}" name="${field.key}" value="${escapeHtml(value)}" ${field.placeholder ? `placeholder="${escapeHtml(field.placeholder)}"` : ''} ${field.required ? 'required' : ''} />
    </label>
  `;
}

function closeModal() {
  document.getElementById('recordModal').classList.remove('open');
  document.getElementById('recordForm').reset();
}

async function handleRecordSubmit(event) {
  event.preventDefault();

  if (!APP_CONFIG.appsScriptUrl) {
    showToast('Apps Script URL missing', 'Set the Apps Script /exec URL in script.js before saving records.');
    return;
  }

  const form = event.target;
  const view = document.getElementById('formView').value;
  const recordId = document.getElementById('recordId').value;
  const formData = new FormData(form);

  const existing = recordId ? (state.dataset[view].find((item) => item.id === recordId) || {}) : {};
  const payload = { ...existing, id: recordId || createId() };

  FORM_SCHEMAS[view].forEach((field) => {
    if (field.save !== false) {
      payload[field.key] = normalizeInputValue(formData.get(field.key));
    }
  });

  payload.createdAt = existing.createdAt || new Date().toISOString();
  payload.updatedAt = new Date().toISOString();

  normalizeRecordBeforeSave(view, payload);

  const validationError = validateRecord(view, payload);
  if (validationError) {
    showToast('Validation failed', validationError);
    return;
  }

  const saveBtn = document.getElementById('saveRecordBtn');
  const originalSaveHtml = saveBtn.innerHTML;
  saveBtn.disabled = true;
  saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving…';

  try {
    const response = await fetchJson('POST', { action: 'saveRecord', view, record: payload });
    const savedRecord = response.record || payload;
    upsertDatasetRow(view, savedRecord);
    state.loadedAt = response.loadedAt || new Date().toISOString();
    state.connection = { ok: true, message: 'Connected to Google Sheets.' };
    saveDatasetCache();
    hydrateControls();
    renderAll();
    closeModal();
    showToast('Record saved', `${VIEWS[view]} record has been saved.`);
  } catch (error) {
    console.error(error);
    showToast('Save failed', error.message || 'Could not save the record to Google Sheets.');
  } finally {
    saveBtn.disabled = false;
    saveBtn.innerHTML = originalSaveHtml;
  }
}

function normalizeRecordBeforeSave(view, payload) {
  payload.firstname = normalizeName(payload.firstname);
  payload.middlename = normalizeName(payload.middlename);
  payload.lastname = normalizeName(payload.lastname);

  if (view === 'clearance' || view === 'yearbook' || view === 'pictureFrames') {
    payload.batch = safeStr(payload.batch);
  }

  if (view === 'yearbook' || view === 'pictureFrames') {
    const suggestion = buildDocumentationFileName({
      claimedDate: payload.claimedDate,
      serviceKey: view,
      firstname: payload.firstname,
      middlename: payload.middlename,
      lastname: payload.lastname,
      ext: '.jpg'
    });
    payload.documentationFileName = safeStr(payload.documentationFileName) || suggestion;
    payload.documentationDriveLink = safeStr(payload.documentationDriveLink);
    payload.documentationSource = payload.documentationDriveLink ? 'google-drive-link' : '';
    payload.documentationPath = payload.documentationDriveLink || '';
  }

  if (view === 'alumni') {
    payload.contact = payload.contact ? payload.contact.replace(/\D/g, '') : '';
    payload.email = safeStr(payload.email).toLowerCase();
    payload.address = safeStr(payload.address);
    payload.work = safeStr(payload.work);
    payload.location = safeStr(payload.location);
    payload.campusCollege = safeStr(payload.campusCollege);
    payload.course = safeStr(payload.course);
    payload.major = safeStr(payload.major);
    payload.yearGraduated = safeStr(payload.yearGraduated);
  }
}

function validateRecord(view, payload) {
  for (const field of FORM_SCHEMAS[view]) {
    if (field.required && !safeStr(payload[field.key])) {
      return `${field.label} is required.`;
    }
  }

  if (view === 'alumni') {
    if (payload.contact && !/^\d{11}$/.test(payload.contact)) {
      return 'Contact number must be exactly 11 digits.';
    }
    if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return 'Please enter a valid email address.';
    }
  }

  if (['yearbook', 'pictureFrames'].includes(view) && payload.documentationDriveLink && !isHttpUrl(payload.documentationDriveLink)) {
    return 'Documentation Drive Link must be a valid HTTPS or HTTP link.';
  }

  return '';
}

function upsertDatasetRow(view, payload) {
  const list = state.dataset[view];
  const index = list.findIndex((item) => String(item.id) === String(payload.id));
  if (index >= 0) {
    list[index] = payload;
  } else {
    list.push(payload);
  }
}

function normalizeInputValue(value) {
  return typeof value === 'string' ? value.trim() : value;
}

function normalizeName(value) {
  return safeStr(value)
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.includes('.') ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

function updateDriveStatus() {
  const yearbookReady = Boolean(APP_CONFIG.googleDrive.yearbookFolderUrl);
  const pictureReady = Boolean(APP_CONFIG.googleDrive.pictureFramesFolderUrl);
  document.getElementById('driveStatus').innerHTML = `${yearbookReady ? 'Yearbook folder ready' : 'Yearbook folder missing'} • ${pictureReady ? 'Picture Frames folder ready' : 'Picture Frames folder missing'}<br><small>Set the shareable folder links in <code>script.js</code>.</small>`;
}

function getDriveFolderUrl(view) {
  if (view === 'yearbook') return APP_CONFIG.googleDrive.yearbookFolderUrl || '';
  if (view === 'pictureFrames') return APP_CONFIG.googleDrive.pictureFramesFolderUrl || '';
  return '';
}

async function openDriveUploadFolder(view, options = {}) {
  const folderUrl = getDriveFolderUrl(view);
  if (!folderUrl) {
    showToast('Drive folder missing', `Set the ${VIEWS[view]} Drive folder link in script.js first.`);
    return;
  }

  const suggestion = getDriveSuggestionFromForm(view);
  if (!options.fromSidebar && suggestion && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(suggestion);
    } catch (error) {
      console.warn('Clipboard copy failed', error);
    }
  }

  window.open(folderUrl, '_blank', 'noopener,noreferrer');
  showToast('Drive folder opened', suggestion && !options.fromSidebar ? `Suggested filename copied: ${suggestion}` : 'Upload the image in Drive, then paste the Drive link into the form.');
}

function syncDriveSuggestionFromForm() {
  const view = document.getElementById('formView')?.value;
  if (!['yearbook', 'pictureFrames'].includes(view)) return;

  const input = document.getElementById('documentationSuggestedName');
  if (!input) return;

  const suggestion = getDriveSuggestionFromForm(view) || 'Fill in the name and claimed date first';
  input.value = suggestion;

  const nameInput = document.querySelector('[name="documentationFileName"]');
  if (nameInput && !safeStr(nameInput.value)) {
    nameInput.value = suggestion === 'Fill in the name and claimed date first' ? '' : suggestion;
  }
}

function getDriveSuggestionFromForm(view) {
  const form = document.getElementById('recordForm');
  if (!form) return '';

  const data = new FormData(form);
  return buildDocumentationFileName({
    claimedDate: normalizeInputValue(data.get('claimedDate')),
    serviceKey: view,
    firstname: normalizeName(data.get('firstname')),
    middlename: normalizeName(data.get('middlename')),
    lastname: normalizeName(data.get('lastname')),
    ext: '.jpg'
  });
}

function buildDocumentationFileName({ claimedDate, serviceKey, firstname, middlename, lastname, ext = '.jpg' }) {
  if (!claimedDate || !firstname || !lastname) return '';
  const serviceSuffix = serviceKey === 'pictureFrames' ? 'picture-frame' : 'yearbook';
  return `${claimedDate}_${slugify(lastname)}_${slugify(firstname)}${middlename ? `_${slugify(middlename)}` : ''}_${serviceSuffix}${ext}`;
}

function slugify(value = '') {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '') || 'record';
}

window.openDriveUploadFolder = openDriveUploadFolder;
window.editRecord = function editRecord(view, id) {
  openRecordModal(view, id);
};

window.deleteRecord = async function deleteRecord(view, id) {
  const record = state.dataset[view].find((row) => String(row.id) === String(id));
  if (!record) return;
  if (!confirm(`Delete ${getFullName(record)} from ${VIEWS[view]}?`)) return;

  try {
    const response = await fetchJson('POST', { action: 'deleteRecord', view, id });
    state.dataset[view] = state.dataset[view].filter((row) => String(row.id) !== String(id));
    state.loadedAt = response.loadedAt || new Date().toISOString();
    saveDatasetCache();
    hydrateControls();
    renderAll();
    showToast('Record deleted', `${VIEWS[view]} record has been removed.`);
  } catch (error) {
    console.error(error);
    showToast('Delete failed', error.message || 'Could not delete the record from Google Sheets.');
  }
};

function getRecordDate(record) {
  return record.claimedDate || record.signedDate || record.updatedAt || record.createdAt || record.birthday || '';
}

function getYearFromRecord(record) {
  const raw = record.claimedDate || record.signedDate || record.yearGraduated || record.birthday || record.updatedAt || record.createdAt || '';
  if (!raw) return '';
  if (/^\d{4}$/.test(String(raw))) return String(raw);
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? '' : String(date.getFullYear());
}

function getFullName(record) {
  return [record.lastname, record.firstname, record.middlename].filter(Boolean).join(', ');
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
}

function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString(undefined, { year: 'numeric', month: 'short', day: '2-digit', hour: 'numeric', minute: '2-digit' });
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function capitalizeWords(text = '') {
  return String(text || '').replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function safeStr(value) {
  return String(value || '').trim();
}

function resetPagesForSearch() {
  ['clearance', 'yearbook', 'pictureFrames', 'alumni'].forEach((view) => {
    state.pageState[view].page = 1;
  });
  persistPageState();
}

function loadPageState() {
  const raw = localStorage.getItem(`${APP_CONFIG.storageKey}-page-state`);
  if (!raw) return deepClone(PAGE_STATE_DEFAULT);
  try {
    return {
      ...deepClone(PAGE_STATE_DEFAULT),
      ...JSON.parse(raw)
    };
  } catch (error) {
    console.warn('Invalid page state', error);
    return deepClone(PAGE_STATE_DEFAULT);
  }
}

function persistPageState() {
  localStorage.setItem(`${APP_CONFIG.storageKey}-page-state`, JSON.stringify(state.pageState));
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function isHttpUrl(value = '') {
  return /^https?:\/\//i.test(String(value || '').trim());
}

function sanitizeUrl(value = '') {
  const text = String(value || '').trim();
  return isHttpUrl(text) ? text : '';
}

function createId() {
  return `id-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
}

function showToast(title, message) {
  const wrap = document.getElementById('toastWrap');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<strong>${escapeHtml(title)}</strong><p>${escapeHtml(message)}</p>`;
  wrap.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
