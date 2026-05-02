// ─── DỮ LIỆU MẪU ───────────────────────────────────────────────────
const TICKETS = [
  {
    id: 'VX-2024-8821',
    status: 'upcoming',
    type: 'bus',
    typeLabel: 'Xe khách',
    typeIcon: '🚌',
    company: 'Phương Trang',
    busType: 'Limousine 9 chỗ',
    from: 'Hà Nội', fromShort: 'HAN',
    to: 'Đà Nẵng', toShort: 'DAD',
    departDate: '2024-12-28',
    departTime: '20:30',
    arriveTime: '08:00',
    duration: '~11.5 giờ',
    seats: ['A3', 'A4'],
    price: 380000,
    origPrice: null,
    points: '+190',
    pickupPoint: 'Bến xe Mỹ Đình',
    dropPoint: 'Bến xe Đà Nẵng',
    passengers: 2,
    amenities: ['🌐 WiFi', '🔌 USB', '❄️ Điều hoà'],
    countdown: true,
    departTimestamp: new Date('2024-12-28T20:30:00').getTime()
  },
  {
    id: 'VX-2024-7703',
    status: 'upcoming',
    type: 'flight',
    typeLabel: 'Máy bay',
    typeIcon: '✈️',
    company: 'Vietnam Airlines',
    busType: 'Phổ thông',
    from: 'TP. Hồ Chí Minh', fromShort: 'SGN',
    to: 'Phú Quốc', toShort: 'PQC',
    departDate: '2024-12-30',
    departTime: '14:05',
    arriveTime: '15:10',
    duration: '~1 giờ 5 phút',
    seats: ['12B'],
    price: 1250000,
    origPrice: 1680000,
    points: '+625',
    pickupPoint: 'Sân bay Tân Sơn Nhất (SGN)',
    dropPoint: 'Sân bay Phú Quốc (PQC)',
    passengers: 1,
    amenities: ['🍽️ Bữa ăn', '🎒 Hành lý 23kg'],
    countdown: true,
    departTimestamp: new Date('2024-12-30T14:05:00').getTime()
  },
  {
    id: 'VX-2024-7290',
    status: 'upcoming',
    type: 'train',
    typeLabel: 'Tàu hoả',
    typeIcon: '🚂',
    company: 'VNR – Đường sắt VN',
    busType: 'Giường nằm điều hoà',
    from: 'Hà Nội', fromShort: 'HAN',
    to: 'Huế', toShort: 'HUE',
    departDate: '2025-01-05',
    departTime: '07:30',
    arriveTime: '19:50',
    duration: '~12.5 giờ',
    seats: ['SL5', 'SL6'],
    price: 450000,
    origPrice: null,
    points: '+225',
    pickupPoint: 'Ga Hà Nội',
    dropPoint: 'Ga Huế',
    passengers: 2,
    amenities: ['❄️ Điều hoà', '🛏️ Giường nằm'],
    countdown: true,
    departTimestamp: new Date('2025-01-05T07:30:00').getTime()
  },
  {
    id: 'VX-2024-5541',
    status: 'completed',
    type: 'bus',
    typeLabel: 'Xe khách',
    typeIcon: '🚌',
    company: 'Thành Bưởi',
    busType: 'Giường nằm 40 chỗ',
    from: 'TP. Hồ Chí Minh', fromShort: 'SGN',
    to: 'Đà Lạt', toShort: 'DLT',
    departDate: '2024-12-10',
    departTime: '22:00',
    arriveTime: '05:30',
    duration: '~7.5 giờ',
    seats: ['B12'],
    price: 165000,
    origPrice: null,
    points: '+82',
    pickupPoint: '246 Sư Vạn Hạnh, Quận 10',
    dropPoint: 'Bến xe Đà Lạt',
    passengers: 1,
    amenities: ['🌐 WiFi', '🔌 USB'],
    countdown: false,
    rating: 5
  },
  {
    id: 'VX-2024-4988',
    status: 'completed',
    type: 'bus',
    typeLabel: 'Xe khách',
    typeIcon: '🚌',
    company: 'Hoàng Long',
    busType: 'Ghế ngồi 45 chỗ',
    from: 'Hà Nội', fromShort: 'HAN',
    to: 'Ninh Bình', toShort: 'NBH',
    departDate: '2024-11-22',
    departTime: '08:00',
    arriveTime: '10:30',
    duration: '~2.5 giờ',
    seats: ['22', '23'],
    price: 90000,
    origPrice: null,
    points: '+45',
    pickupPoint: 'Bến xe Giáp Bát',
    dropPoint: 'Bến xe Ninh Bình',
    passengers: 2,
    amenities: ['❄️ Điều hoà'],
    countdown: false,
    rating: 4
  },
  {
    id: 'VX-2024-4201',
    status: 'completed',
    type: 'flight',
    typeLabel: 'Máy bay',
    typeIcon: '✈️',
    company: 'VietJet Air',
    busType: 'Phổ thông',
    from: 'Hà Nội', fromShort: 'HAN',
    to: 'TP. Hồ Chí Minh', toShort: 'SGN',
    departDate: '2024-11-15',
    departTime: '06:00',
    arriveTime: '08:05',
    duration: '~2 giờ 5 phút',
    seats: ['7A'],
    price: 890000,
    origPrice: 1200000,
    points: '+445',
    pickupPoint: 'Sân bay Nội Bài (HAN)',
    dropPoint: 'Sân bay Tân Sơn Nhất (SGN)',
    passengers: 1,
    amenities: ['🎒 Hành lý 20kg'],
    countdown: false,
    rating: 4
  },
  {
    id: 'VX-2024-3367',
    status: 'completed',
    type: 'bus',
    typeLabel: 'Xe khách',
    typeIcon: '🚌',
    company: 'Phương Trang',
    busType: 'Limousine 9 chỗ',
    from: 'TP. Hồ Chí Minh', fromShort: 'SGN',
    to: 'Vũng Tàu', toShort: 'VTU',
    departDate: '2024-10-28',
    departTime: '09:00',
    arriveTime: '11:00',
    duration: '~2 giờ',
    seats: ['A2'],
    price: 85000,
    origPrice: null,
    points: '+42',
    pickupPoint: 'Văn phòng Đinh Tiên Hoàng, Q.Bình Thạnh',
    dropPoint: 'Bến xe Vũng Tàu',
    passengers: 1,
    amenities: ['🌐 WiFi', '🔌 USB', '❄️ Điều hoà'],
    countdown: false,
    rating: 5
  },
  {
    id: 'VX-2024-2890',
    status: 'completed',
    type: 'train',
    typeLabel: 'Tàu hoả',
    typeIcon: '🚂',
    company: 'VNR – Đường sắt VN',
    busType: 'Ghế ngồi mềm',
    from: 'Hà Nội', fromShort: 'HAN',
    to: 'Đà Nẵng', toShort: 'DAD',
    departDate: '2024-10-01',
    departTime: '06:00',
    arriveTime: '18:00',
    duration: '~12 giờ',
    seats: ['S23'],
    price: 320000,
    origPrice: null,
    points: '+160',
    pickupPoint: 'Ga Hà Nội',
    dropPoint: 'Ga Đà Nẵng',
    passengers: 1,
    amenities: ['❄️ Điều hoà', '🍽️ Bữa ăn'],
    countdown: false,
    rating: 3
  },
  {
    id: 'VX-2024-1122',
    status: 'cancelled',
    type: 'bus',
    typeLabel: 'Xe khách',
    typeIcon: '🚌',
    company: 'Kumho Samco',
    busType: 'Giường nằm',
    from: 'TP. Hồ Chí Minh', fromShort: 'SGN',
    to: 'Nha Trang', toShort: 'NTR',
    departDate: '2024-09-15',
    departTime: '21:00',
    arriveTime: '06:00',
    duration: '~9 giờ',
    seats: ['C08'],
    price: 180000,
    origPrice: null,
    points: '0',
    pickupPoint: 'Bến xe Miền Đông',
    dropPoint: 'Bến xe Nha Trang',
    passengers: 1,
    amenities: ['❄️ Điều hoà', '🌐 WiFi'],
    countdown: false,
    cancelReason: 'Khách hàng hủy'
  },
  {
    id: 'VX-2024-0748',
    status: 'cancelled',
    type: 'flight',
    typeLabel: 'Máy bay',
    typeIcon: '✈️',
    company: 'Bamboo Airways',
    busType: 'Phổ thông',
    from: 'Hà Nội', fromShort: 'HAN',
    to: 'Phú Quốc', toShort: 'PQC',
    departDate: '2024-08-20',
    departTime: '10:00',
    arriveTime: '12:15',
    duration: '~2 giờ 15 phút',
    seats: ['15C'],
    price: 1100000,
    origPrice: null,
    points: '0',
    pickupPoint: 'Sân bay Nội Bài (HAN)',
    dropPoint: 'Sân bay Phú Quốc (PQC)',
    passengers: 1,
    amenities: ['🎒 Hành lý 20kg'],
    countdown: false,
    cancelReason: 'Hãng bay hủy chuyến – Đã hoàn tiền'
  }
];

// ─── STATE ──────────────────────────────────────────────────────────
let currentTab = 'all';
let currentSort = 'newest';
let searchQuery = '';

// ─── HELPERS ────────────────────────────────────────────────────────
function fmtPrice(n) {
  return n.toLocaleString('vi-VN') + 'đ';
}

function fmtDate(dateStr) {
  const d = new Date(dateStr);
  const days = ['CN','T2','T3','T4','T5','T6','T7'];
  return `${days[d.getDay()]}, ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
}

function statusLabel(s) {
  return { upcoming: '🟢 Sắp đi', completed: '✅ Đã đi', cancelled: '❌ Đã huỷ' }[s];
}

function getCountdown(ts) {
  const diff = ts - Date.now();
  if (diff <= 0) return null;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  return { d, h, m };
}

// ─── RENDER ─────────────────────────────────────────────────────────
function renderTickets() {
  let list = [...TICKETS];

  // Filter by tab
  if (currentTab !== 'all') list = list.filter(t => t.status === currentTab);

  // Filter by search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(t =>
      t.from.toLowerCase().includes(q) ||
      t.to.toLowerCase().includes(q) ||
      t.company.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q) ||
      t.typeLabel.toLowerCase().includes(q)
    );
  }

  // Sort
  list.sort((a, b) => {
    if (currentSort === 'newest')     return new Date(b.departDate) - new Date(a.departDate);
    if (currentSort === 'oldest')     return new Date(a.departDate) - new Date(b.departDate);
    if (currentSort === 'price-high') return b.price - a.price;
    if (currentSort === 'price-low')  return a.price - b.price;
    return 0;
  });

  const container = document.getElementById('ticketList');
  const empty = document.getElementById('emptyState');

  if (list.length === 0) {
    container.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  container.innerHTML = list.map((t, i) => buildCard(t, i)).join('');

  // Countdown timers
  TICKETS.filter(t => t.countdown).forEach(t => startCountdown(t));
}

function buildCard(t, i) {
  const cd = t.countdown ? getCountdown(t.departTimestamp) : null;
  const delay = `animation-delay:${i * 0.06}s`;

  const priceHTML = t.origPrice
    ? `<span class="price-orig">${fmtPrice(t.origPrice)}</span>
       <div class="ticket-price sale">${fmtPrice(t.price)}</div>`
    : `<div class="ticket-price">${fmtPrice(t.price)}</div>`;

  const actionsHTML = buildActions(t);

  const countdownHTML = (t.status === 'upcoming' && cd)
    ? `<div class="countdown-bar">
        <span class="countdown-icon">⏱️</span>
        <span class="countdown-text">Chuyến đi sắp khởi hành</span>
        <div class="countdown-clock" id="cd-${t.id}">
          <div class="clock-unit">${pad(cd.d)}<span>ngày</span></div>
          <div class="clock-unit">${pad(cd.h)}<span>giờ</span></div>
          <div class="clock-unit">${pad(cd.m)}<span>phút</span></div>
        </div>
      </div>` : '';

  const ratingHTML = t.rating
    ? `<span class="meta-chip"><span class="chip-icon">⭐</span> ${t.rating}/5 đánh giá</span>`
    : (t.cancelReason ? `<span class="meta-chip" style="color:var(--red)">⚠️ ${t.cancelReason}</span>` : '');

  return `
  <div class="ticket-card ${t.status}" style="${delay}" onclick="openDrawer('${t.id}')">
    <div class="ticket-main">
      <div class="transport-icon ${t.type}">${t.typeIcon}</div>

      <div class="route-main">
        <div class="route-code">
          <span class="ticket-code">${t.id}</span>
          <span class="status-badge ${t.status}">${statusLabel(t.status)}</span>
        </div>
        <div class="route-stops">
          <div class="stop-city">${t.fromShort}</div>
          <div class="route-line-wrap">
            <div class="duration-label">${t.duration}</div>
            <div class="route-line-bar"></div>
          </div>
          <div class="stop-city">${t.toShort}</div>
        </div>
        <div class="route-meta-row">
          <span class="meta-chip"><span class="chip-icon">📅</span> ${fmtDate(t.departDate)}</span>
          <span class="meta-chip"><span class="chip-icon">🕐</span> ${t.departTime} – ${t.arriveTime}</span>
          <span class="meta-chip"><span class="chip-icon">👥</span> ${t.passengers} hành khách</span>
          ${ratingHTML}
        </div>
      </div>

      <div class="ticket-price-col">
        ${priceHTML}
        <div class="price-points">${t.status !== 'cancelled' ? '🏆 ' + t.points + ' điểm' : ''}</div>
      </div>

      <div class="ticket-actions" onclick="event.stopPropagation()">
        ${actionsHTML}
      </div>
    </div>

    <div class="ticket-bottom">
      <div class="company-badge">
        <div class="company-logo">${t.typeIcon}</div>
        ${t.company} · ${t.busType}
      </div>
      <div class="ticket-amenities">
        ${t.amenities.map(a => `<span class="amenity">${a}</span>`).join('')}
      </div>
      <button class="btn-view-detail" onclick="event.stopPropagation(); openDrawer('${t.id}')">
        Xem chi tiết ›
      </button>
    </div>

    ${countdownHTML}
  </div>`;
}

function buildActions(t) {
  if (t.status === 'upcoming') {
    return `
      <button class="btn-action primary" onclick="downloadTicket('${t.id}')">📥 Tải vé</button>
      <button class="btn-action outline" onclick="doRebook('${t.id}')">🔗 Chia sẻ</button>
      <button class="btn-action danger" onclick="cancelTicket('${t.id}')">🚫 Huỷ vé</button>`;
  }
  if (t.status === 'completed') {
    return `
      <button class="btn-action primary" onclick="doRebook('${t.id}')">🔄 Đặt lại</button>
      <button class="btn-action outline" onclick="downloadTicket('${t.id}')">📥 Tải vé</button>`;
  }
  return `
    <button class="btn-action primary" onclick="doRebook('${t.id}')">🔄 Đặt lại</button>
    <button class="btn-action disabled" disabled>❌ Đã huỷ</button>`;
}

function pad(n) { return String(n).padStart(2, '0'); }

function startCountdown(ticket) {
  function tick() {
    const cd = getCountdown(ticket.departTimestamp);
    const el = document.getElementById(`cd-${ticket.id}`);
    if (!el || !cd) return;
    el.innerHTML = `
      <div class="clock-unit">${pad(cd.d)}<span>ngày</span></div>
      <div class="clock-unit">${pad(cd.h)}<span>giờ</span></div>
      <div class="clock-unit">${pad(cd.m)}<span>phút</span></div>`;
  }
  tick();
  setInterval(tick, 60000);
}

// ─── TABS & FILTER ──────────────────────────────────────────────────
function switchTab(btn) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  currentTab = btn.dataset.status;
  renderTickets();
}

function filterTickets() {
  searchQuery = document.getElementById('searchInput').value.trim();
  renderTickets();
}

function sortTickets(val) {
  currentSort = val;
  renderTickets();
}

// ─── DRAWER ─────────────────────────────────────────────────────────
function openDrawer(id) {
  const t = TICKETS.find(x => x.id === id);
  if (!t) return;

  document.getElementById('drBody').innerHTML = buildDrawerContent(t);
  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById('drawerPanel').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('drawerPanel').classList.remove('open');
  document.body.style.overflow = '';
}

function buildDrawerContent(t) {
  const qrCells = Array.from({length:49}, (_,i) =>
    `<div class="qr-cell" style="background:${Math.random()>0.4?'#0D1F3C':'transparent'}"></div>`
  ).join('');

  const extraRows = t.status === 'cancelled'
    ? `<div class="e-row"><span class="e-key">Lý do huỷ</span><span class="e-val red">${t.cancelReason}</span></div>`
    : '';

  const ratingSection = t.rating
    ? `<div style="background:var(--off-white);border-radius:10px;padding:14px 16px;margin-top:4px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:13px;font-weight:600;color:var(--text-mid);">Đánh giá chuyến đi</span>
        <div style="display:flex;gap:4px;">${'⭐'.repeat(t.rating)}${'☆'.repeat(5-t.rating)}</div>
       </div>` : '';

  const actionsSection = buildDrawerActions(t);

  return `
  <div class="e-ticket">
    <div class="e-ticket-header">
      <div class="e-ticket-logo">Vé<span>Xe</span></div>
      <div class="e-ticket-code">${t.id}</div>
    </div>

    <div class="e-ticket-route-big">
      <div class="e-city-big">
        ${t.fromShort}
        <div class="e-city-name">${t.from}</div>
      </div>
      <div class="e-route-arrow">✈</div>
      <div class="e-city-big" style="text-align:right">
        ${t.toShort}
        <div class="e-city-name">${t.to}</div>
      </div>
    </div>

    <div class="e-ticket-body">
      <div class="e-row">
        <span class="e-key">Ngày khởi hành</span>
        <span class="e-val">${fmtDate(t.departDate)}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Giờ đi – Giờ đến</span>
        <span class="e-val">${t.departTime} → ${t.arriveTime}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Thời gian</span>
        <span class="e-val">${t.duration}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Nhà xe / Hãng</span>
        <span class="e-val">${t.company}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Loại xe / hạng</span>
        <span class="e-val">${t.busType}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Số ghế</span>
        <span class="e-val">${t.seats.join(', ')}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Hành khách</span>
        <span class="e-val">${t.passengers} người</span>
      </div>
      <div class="e-row">
        <span class="e-key">Điểm đón</span>
        <span class="e-val">${t.pickupPoint}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Điểm trả</span>
        <span class="e-val">${t.dropPoint}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Tiện ích</span>
        <span class="e-val">${t.amenities.join(' · ')}</span>
      </div>
      ${extraRows}
      <div class="e-row">
        <span class="e-key">Tổng thanh toán</span>
        <span class="e-val" style="font-size:17px;color:var(--navy);">${fmtPrice(t.price)}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Trạng thái</span>
        <span class="e-val ${t.status === 'upcoming' ? 'green' : t.status === 'cancelled' ? 'red' : ''}">${statusLabel(t.status)}</span>
      </div>
      <div class="e-row">
        <span class="e-key">Điểm thưởng</span>
        <span class="e-val gold">${t.status !== 'cancelled' ? '🏆 ' + t.points + ' điểm' : 'Không có'}</span>
      </div>
    </div>

    <div class="e-dashed"></div>

    <div class="qr-block">
      <div class="qr-box">${qrCells}</div>
      <div class="qr-label">Mã QR – Xuất trình khi lên xe</div>
    </div>
  </div>

  ${ratingSection}

  <div class="drawer-actions" style="margin-top:4px;">
    ${actionsSection}
  </div>`;
}

function buildDrawerActions(t) {
  if (t.status === 'upcoming') {
    return `
      <button class="btn-action primary" onclick="downloadTicket('${t.id}')">📥 Tải xuống vé điện tử</button>
      <button class="btn-action outline" onclick="shareTicket('${t.id}')">🔗 Chia sẻ vé</button>
      <button class="btn-action danger" onclick="cancelTicket('${t.id}')">🚫 Huỷ chuyến</button>`;
  }
  if (t.status === 'completed') {
    return `
      <button class="btn-action primary" onclick="doRebook('${t.id}')">🔄 Đặt lại tuyến này</button>
      <button class="btn-action outline" onclick="downloadTicket('${t.id}')">📥 Tải xuống vé</button>`;
  }
  return `
    <button class="btn-action primary" onclick="doRebook('${t.id}')">🔄 Đặt lại tuyến này</button>`;
}

// ─── ACTIONS ────────────────────────────────────────────────────────
function downloadTicket(id) {
  showToast('📥 Đang tải vé xuống...', 'info');
  setTimeout(() => showToast('✅ Tải vé thành công!', 'success'), 1200);
}

function shareTicket(id) {
  if (navigator.share) {
    navigator.share({ title: 'Vé VéXe ' + id, text: 'Chia sẻ vé đi xe', url: window.location.href });
  } else {
    showToast('🔗 Đã sao chép link chia sẻ!', 'success');
  }
}

function doRebook(id) {
  const t = TICKETS.find(x => x.id === id);
  showToast(`🔄 Đang chuyển đến tìm vé ${t.from} → ${t.to}...`, 'info');
  setTimeout(() => window.location.href = 'index.html', 1500);
}

function cancelTicket(id) {
  if (!confirm('Bạn có chắc muốn huỷ vé này? Phí huỷ có thể áp dụng.')) return;
  const t = TICKETS.find(x => x.id === id);
  t.status = 'cancelled';
  t.cancelReason = 'Khách hàng hủy';
  t.countdown = false;
  closeDrawer();
  updateCounts();
  renderTickets();
  showToast('✅ Đã huỷ vé thành công. Hoàn tiền trong 3–5 ngày làm việc.', 'success');
}

// ─── COUNTS ─────────────────────────────────────────────────────────
function updateCounts() {
  const counts = { all: 0, upcoming: 0, completed: 0, cancelled: 0 };
  TICKETS.forEach(t => { counts.all++; counts[t.status]++; });
  document.getElementById('cnt-all').textContent       = counts.all;
  document.getElementById('cnt-upcoming').textContent  = counts.upcoming;
  document.getElementById('cnt-completed').textContent = counts.completed;
  document.getElementById('cnt-cancelled').textContent = counts.cancelled;
  document.getElementById('statTotal').textContent    = counts.all;
  document.getElementById('statUpcoming').textContent = counts.upcoming;
}

// ─── TOAST ──────────────────────────────────────────────────────────
function showToast(msg, type = 'info') {
  const old = document.querySelector('.vx-toast');
  if (old) old.remove();

  const el = document.createElement('div');
  el.className = 'vx-toast';
  el.textContent = msg;
  const bg = type === 'success' ? '#16A34A' : type === 'error' ? '#DC2626' : '#0060C4';
  el.style.cssText = `
    position:fixed; bottom:28px; left:50%; transform:translateX(-50%) translateY(20px);
    background:${bg}; color:white; padding:12px 24px; border-radius:10px;
    font-family:'Be Vietnam Pro',sans-serif; font-size:14px; font-weight:600;
    box-shadow:0 8px 24px rgba(0,0,0,0.2); z-index:9999;
    opacity:0; transition:all 0.3s ease; max-width:90vw; text-align:center; white-space:nowrap;
  `;
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

// ─── INIT ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCounts();
  renderTickets();
});