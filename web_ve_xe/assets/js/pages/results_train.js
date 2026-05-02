// ══════════════════════════════════════════
//  VéXe – script_train.js  (Tàu hỏa)
// ══════════════════════════════════════════

// ── TRAIN DATA ─────────────────────────────
const trains = [
  {
    id: 1,
    trainNum: 'SE1', trainName: 'Thống Nhất Bắc Nam',
    type: 'express', typeLabel: 'Tốc hành',
    icon: '🚄',
    rating: 4.6, reviews: 2340,
    depTime: '06:00', arrTime: '28:30+1',
    depStation: 'Ga Hà Nội', arrStation: 'Ga Sài Gòn',
    depCode: 'HNO', arrCode: 'SGO',
    duration: '34h30',
    stops: ['Ga Vinh 09:20', 'Ga Huế 16:45', 'Ga Đà Nẵng 18:50', 'Ga Nha Trang 03:10'],
    origPrice: 800000, price: 620000,
    saleTag: '-23%', seatsLeft: 8,
    seatClasses: [
      { name: 'Nằm mềm điều hòa', icon: '🛏️', desc: '4 giường/khoang', price: 950000 },
      { name: 'Nằm cứng điều hòa', icon: '🪵', desc: '6 giường/khoang', price: 620000 },
      { name: 'Ngồi mềm điều hòa', icon: '💺', desc: 'Ghế dựa có điều hòa', price: 480000 },
      { name: 'Ngồi cứng', icon: '🪑', desc: 'Ghế cố định', price: 320000 },
    ],
    amenities: ['Điều hòa', 'Nhà ăn', 'Ổ điện', 'WiFi'],
    policy: ['Hoàn vé trước 24h: 100%', 'Hoàn trước 12h: 50%', 'Đổi tàu miễn phí 1 lần'],
  },
  {
    id: 2,
    trainNum: 'SE3', trainName: 'Thống Nhất Bắc Nam',
    type: 'express', typeLabel: 'Tốc hành',
    icon: '🚄',
    rating: 4.5, reviews: 1980,
    depTime: '19:30', arrTime: '22:00+1',
    depStation: 'Ga Hà Nội', arrStation: 'Ga Sài Gòn',
    depCode: 'HNO', arrCode: 'SGO',
    duration: '26h30',
    stops: ['Ga Vinh 22:50', 'Ga Đà Nẵng 06:00', 'Ga Nha Trang 14:30'],
    origPrice: null, price: 750000,
    saleTag: null, seatsLeft: 15,
    seatClasses: [
      { name: 'Nằm mềm điều hòa', icon: '🛏️', desc: '4 giường/khoang', price: 1100000 },
      { name: 'Nằm cứng điều hòa', icon: '🪵', desc: '6 giường/khoang', price: 750000 },
      { name: 'Ngồi mềm điều hòa', icon: '💺', desc: 'Ghế dựa có điều hòa', price: 560000 },
    ],
    amenities: ['Điều hòa', 'Nhà ăn', 'Ổ điện'],
    policy: ['Hoàn vé trước 24h: 100%', 'Đổi tàu miễn phí 1 lần'],
  },
  {
    id: 3,
    trainNum: 'TN1', trainName: 'Thống Nhất',
    type: 'night', typeLabel: 'Xuyên đêm',
    icon: '🌙',
    rating: 4.2, reviews: 876,
    depTime: '22:00', arrTime: '14:30+2',
    depStation: 'Ga Hà Nội', arrStation: 'Ga Sài Gòn',
    depCode: 'HNO', arrCode: 'SGO',
    duration: '40h30',
    stops: ['Ga Thanh Hóa 23:55', 'Ga Vinh 02:30', 'Ga Huế 12:00', 'Ga Đà Nẵng 14:10', 'Ga Quảng Ngãi 16:40'],
    origPrice: 600000, price: 380000,
    saleTag: '-37%', seatsLeft: 3,
    seatClasses: [
      { name: 'Nằm cứng', icon: '🪵', desc: '6 giường/khoang', price: 490000 },
      { name: 'Ngồi cứng', icon: '🪑', desc: 'Ghế cố định', price: 380000 },
    ],
    amenities: ['Quạt/Điều hòa', 'Nhà ăn'],
    policy: ['Hoàn vé trước 24h: 80%', 'Không đổi tàu'],
  },
  {
    id: 4,
    trainNum: 'SE5', trainName: 'Thống Nhất Bắc Nam',
    type: 'express', typeLabel: 'Tốc hành',
    icon: '🚄',
    rating: 4.7, reviews: 3100,
    depTime: '08:00', arrTime: '06:00+1',
    depStation: 'Ga Hà Nội', arrStation: 'Ga Sài Gòn',
    depCode: 'HNO', arrCode: 'SGO',
    duration: '22h00',
    stops: ['Ga Vinh 11:20', 'Ga Đà Nẵng 18:00'],
    origPrice: null, price: 1200000,
    saleTag: null, seatsLeft: 5,
    seatClasses: [
      { name: 'Nằm mềm VIP', icon: '🛏️', desc: '2 giường/khoang cao cấp', price: 1800000 },
      { name: 'Nằm mềm điều hòa', icon: '🛏️', desc: '4 giường/khoang', price: 1200000 },
      { name: 'Nằm cứng điều hòa', icon: '🪵', desc: '6 giường/khoang', price: 890000 },
    ],
    amenities: ['Điều hòa', 'Nhà ăn cao cấp', 'Ổ điện', 'WiFi', 'Chăn gối'],
    policy: ['Hoàn vé trước 48h: 100%', 'Đổi tàu 2 lần miễn phí', 'Xuất hóa đơn VAT'],
  },
  {
    id: 5,
    trainNum: 'SE7', trainName: 'Thống Nhất Bắc Nam',
    type: 'regular', typeLabel: 'Thường',
    icon: '🚃',
    rating: 4.0, reviews: 542,
    depTime: '14:00', arrTime: '18:30+1',
    depStation: 'Ga Hà Nội', arrStation: 'Ga Sài Gòn',
    depCode: 'HNO', arrCode: 'SGO',
    duration: '28h30',
    stops: ['Ga Vinh 17:20', 'Ga Huế 00:45', 'Ga Đà Nẵng 02:50', 'Ga Nha Trang 11:20'],
    origPrice: 520000, price: 410000,
    saleTag: '-21%', seatsLeft: 22,
    seatClasses: [
      { name: 'Nằm cứng điều hòa', icon: '🪵', desc: '6 giường/khoang', price: 540000 },
      { name: 'Ngồi mềm điều hòa', icon: '💺', desc: 'Ghế dựa có điều hòa', price: 410000 },
      { name: 'Ngồi cứng', icon: '🪑', desc: 'Ghế cố định', price: 290000 },
    ],
    amenities: ['Điều hòa', 'Ổ điện'],
    policy: ['Hoàn vé trước 24h: 75%'],
  },
];

let currentTrains = [...trains];

// ── HELPERS ────────────────────────────────
function getParams() {
  const p = new URLSearchParams(window.location.search);
  return {
    origin: p.get('origin') || 'Hà Nội',
    dest:   p.get('dest')   || 'TP. Hồ Chí Minh',
    date:   p.get('date')   || new Date().toISOString().split('T')[0],
  };
}
function formatDate(dateStr) {
  const d = new Date(dateStr);
  const days = ['CN','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'];
  return { day: days[d.getDay()], date: d.toLocaleDateString('vi-VN') };
}
function formatPrice(n) { return n.toLocaleString('vi-VN') + 'đ'; }
function amenityIcon(a) {
  const map = { 'Điều hòa':'❄️','WiFi':'📶','Ổ điện':'🔌','Nhà ăn':'🍜','Nhà ăn cao cấp':'🍽️','Chăn gối':'🛏️','Quạt/Điều hòa':'🌬️' };
  return map[a] || '✓';
}

// ── PAGE INIT ──────────────────────────────
function initPage() {
  const { origin, dest, date } = getParams();
  document.getElementById('hs-origin').textContent = origin;
  document.getElementById('hs-dest').textContent   = dest;
  document.getElementById('hs-date').textContent   = new Date(date).toLocaleDateString('vi-VN');
  document.getElementById('bc-route').textContent  = `${origin} → ${dest}`;
  document.getElementById('routeLabel').textContent = ` · ${origin} → ${dest}`;
  buildDateTabs(date);
  renderTrains(currentTrains);
}

// ── DATE TABS ──────────────────────────────
function buildDateTabs(baseDate) {
  const container = document.getElementById('dateTabs');
  const prices = [380000, 410000, 620000, 750000, 620000, 490000, 380000];
  for (let i = -1; i <= 5; i++) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + i);
    const { day, date } = formatDate(d.toISOString().split('T')[0]);
    const tab = document.createElement('button');
    tab.className = 'date-tab' + (i === 0 ? ' active' : '');
    tab.innerHTML = `
      <div class="date-tab-day">${i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : day}</div>
      <div class="date-tab-date">${date}</div>
      <div class="date-tab-price">${formatPrice(prices[i + 1])}</div>`;
    tab.onclick = () => {
      document.querySelectorAll('.date-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    };
    container.appendChild(tab);
  }
}

// ── RENDER TRAINS ──────────────────────────
function renderTrains(list) {
  const container = document.getElementById('trainList');
  document.getElementById('totalCount').textContent = list.length;
  if (list.length === 0) {
    container.innerHTML = `<div style="background:white;border-radius:14px;padding:60px;text-align:center;">
      <div style="font-size:48px">🚂</div>
      <div style="font-size:16px;font-weight:700;margin-top:12px;">Không tìm thấy chuyến tàu phù hợp</div>
      <div style="color:#6B8A72;font-size:14px;margin-top:6px;">Hãy thử thay đổi bộ lọc hoặc chọn ngày khác</div>
    </div>`;
    return;
  }

  container.innerHTML = list.map((t, idx) => `
    <div class="train-card" style="animation-delay:${idx * 0.06}s">

      <div class="train-banner">
        <span class="train-number">${t.trainNum}</span>
        <span class="train-name">${t.trainName}</span>
        <span class="train-badge ${t.type}">${t.typeLabel}</span>
      </div>

      <div class="train-card-top">

        <div class="station-info">
          <div class="train-logo">${t.icon}</div>
          <div class="train-route-code">${t.depCode} → ${t.arrCode}</div>
          <div style="font-size:12px;color:var(--gray);">★ ${t.rating} (${t.reviews.toLocaleString()})</div>
        </div>

        <div class="train-route">
          <div class="route-point">
            <div class="route-time">${t.depTime}</div>
            <div class="route-station">${t.depStation}</div>
          </div>
          <div class="train-middle">
            <div class="train-duration">🕐 ${t.duration}</div>
            <div class="train-line-wrap">
              <div class="track-line"></div>
              <div class="train-icon">🚂</div>
            </div>
            <div class="train-stops-badge">${t.stops.length} ga dừng</div>
          </div>
          <div class="route-point">
            <div class="route-time">${t.arrTime}</div>
            <div class="route-station">${t.arrStation}</div>
          </div>
        </div>

        <div class="train-cta">
          <div class="train-price">
            ${t.origPrice ? `<div class="price-orig">${formatPrice(t.origPrice)}</div>` : ''}
            <div class="price-main ${t.origPrice ? 'sale' : ''}">từ ${formatPrice(t.price)}</div>
            <div class="price-unit">/ khách</div>
          </div>
          <div class="seats-avail ${t.seatsLeft <= 5 ? 'few' : 'ok'}">
            ${t.seatsLeft <= 5 ? '🔥' : '✅'} Còn ${t.seatsLeft} chỗ
          </div>
          <button class="btn-book" onclick="bookTrain(${t.id})">Đặt vé →</button>
        </div>

      </div>

      <!-- Seat classes pills -->
      <div class="seat-classes-strip">
        ${t.seatClasses.map((sc, si) => `
          <div class="seat-class-pill ${si === 0 ? 'selected' : ''}"
               onclick="selectSeatClass(this, ${t.id}, ${si})">
            ${sc.icon} ${sc.name}
            <span class="pill-price">${formatPrice(sc.price)}</span>
          </div>`).join('')}
        ${t.saleTag ? `<div class="sale-tag">⚡ ${t.saleTag}</div>` : ''}
        <button class="btn-detail" onclick="toggleDetail(${t.id}, this)">Chi tiết ▾</button>
      </div>

      <!-- Detail panel -->
      <div class="train-detail" id="detail-${t.id}">
        <div class="detail-grid">
          <div><div class="detail-label">Tàu số</div><div class="detail-val">${t.trainNum}</div></div>
          <div><div class="detail-label">Loại</div><div class="detail-val">${t.typeLabel}</div></div>
          <div><div class="detail-label">Hành trình</div><div class="detail-val">${t.duration}</div></div>
          <div><div class="detail-label">Đánh giá</div><div class="detail-val">★ ${t.rating} / 5</div></div>
        </div>

        <div class="stations-section">
          <div class="stations-title">🛤️ Các ga dừng</div>
          <div class="stations-list">
            <div class="station-item">
              <div class="station-line">
                <div class="station-dot" style="background:var(--rail);width:12px;height:12px;"></div>
                <div class="station-connector"></div>
              </div>
              <div class="station-content">
                <div class="station-time">${t.depTime}</div>
                <div class="station-name">${t.depStation} (Ga xuất phát)</div>
              </div>
            </div>
            ${t.stops.map((s, si) => `
              <div class="station-item">
                <div class="station-line">
                  <div class="station-dot"></div>
                  ${si < t.stops.length - 1 || true ? '<div class="station-connector"></div>' : ''}
                </div>
                <div class="station-content">
                  <div class="station-time">${s.split(' ').pop()}</div>
                  <div class="station-name">${s.split(' ').slice(0, -1).join(' ')}</div>
                </div>
              </div>`).join('')}
            <div class="station-item">
              <div class="station-line">
                <div class="station-dot" style="background:var(--gold);width:12px;height:12px;"></div>
              </div>
              <div class="station-content">
                <div class="station-time">${t.arrTime}</div>
                <div class="station-name">${t.arrStation} (Ga đến)</div>
              </div>
            </div>
          </div>
        </div>

        <div class="policy-row">
          ${t.policy.map(p => `<div class="policy-tag">✓ ${p}</div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function selectSeatClass(el, trainId, idx) {
  const strip = el.closest('.seat-classes-strip');
  strip.querySelectorAll('.seat-class-pill').forEach(p => p.classList.remove('selected'));
  el.classList.add('selected');
}

function toggleDetail(id, btn) {
  const panel = document.getElementById(`detail-${id}`);
  const open  = panel.classList.toggle('open');
  btn.innerHTML = open ? 'Thu gọn ▴' : 'Chi tiết ▾';
}

// ── SORT ───────────────────────────────────
function sortBy(key, btn) {
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const sorted = [...currentTrains].sort((a, b) => {
    if (key === 'price')  return a.price - b.price;
    if (key === 'time')   return a.depTime.localeCompare(b.depTime);
    if (key === 'rating') return b.rating - a.rating;
  });
  renderTrains(sorted);
}

// ── FILTERS ────────────────────────────────
function updatePrice(val) {
  document.getElementById('priceLabel').textContent = parseInt(val).toLocaleString('vi-VN') + 'đ';
  currentTrains = trains.filter(t => t.price <= parseInt(val));
  renderTrains(currentTrains);
}
function toggleChip(chip) { chip.classList.toggle('selected'); }
function resetFilters() {
  document.getElementById('priceRange').value = 2000000;
  document.getElementById('priceLabel').textContent = '2.000.000đ';
  document.querySelectorAll('.time-chip').forEach(c => c.classList.add('selected'));
  document.querySelectorAll('.filter-opt input').forEach(cb => cb.checked = true);
  currentTrains = [...trains];
  renderTrains(currentTrains);
}

// ── BOOKING ────────────────────────────────
function bookTrain(id) { openDrawer(id); }
function goBack() { window.location.href = 'index.html'; }

// ══════════════════════════════════════════
//  DRAWER
// ══════════════════════════════════════════
let drState = {
  train: null, step: 1,
  selSeatClass: 0,
  pax: { adult: 1, child: 0 },
  selPay: 0, voucherApplied: false, discount: 0,
  form: { lastName: '', firstName: '', phone: '', email: '', idCard: '' }
};

const PAY_DATA = [
  { label: 'MoMo',     sub: 'Ví điện tử MoMo',       bg: '#F05DAA', color: 'white' },
  { label: 'ZaloPay',  sub: 'Ví điện tử ZaloPay',    bg: '#0068FF', color: 'white' },
  { label: 'VNPay',    sub: 'Thanh toán qua VNPay',  bg: '#CF2127', color: 'white' },
  { label: 'ATM/Visa', sub: 'Thẻ ngân hàng nội địa', bg: '#1A1A2E', color: 'white' },
];

function calcTotal() {
  if (!drState.train) return 0;
  const sc    = drState.train.seatClasses[drState.selSeatClass];
  const base  = sc.price;
  const count = drState.pax.adult + drState.pax.child * 0.5;
  return Math.max(0, Math.round(base * count) - drState.discount);
}

function openDrawer(trainId) {
  const train = trains.find(t => t.id === trainId);
  drState.train = train; drState.step = 1; drState.selSeatClass = 0;
  drState.pax = { adult: 1, child: 0 };
  drState.selPay = 0; drState.voucherApplied = false; drState.discount = 0;

  document.getElementById('dr-train-info').textContent = `${train.trainNum} · ${train.trainName}`;
  document.getElementById('dr-train-name').textContent = `${train.depStation} → ${train.arrStation}`;

  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById('drawerPanel').classList.add('open');
  document.body.style.overflow = 'hidden';

  drRenderStep(1); drUpdateStepBar(1); drUpdateFooter();
}

function closeDrawer() {
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('drawerPanel').classList.remove('open');
  document.body.style.overflow = '';
}

function drUpdateStepBar(n) {
  ['dsc1','dsc2','dsc3'].forEach((id, i) => {
    const el  = document.getElementById(id);
    const lbl = document.getElementById('dsl' + (i + 1));
    if (i + 1 < n)       { el.className = 'dr-step-circle done';     el.textContent = '✓'; }
    else if (i + 1 === n) { el.className = 'dr-step-circle active';   el.textContent = i + 1; }
    else                   { el.className = 'dr-step-circle inactive'; el.textContent = i + 1; }
    lbl.className = 'dr-step-label' + (i + 1 === n ? ' active' : '');
  });
  ['dln1','dln2'].forEach((id, i) => {
    document.getElementById(id).className = 'dr-step-line' + (i + 1 < n ? ' done' : '');
  });
}

function drUpdateFooter() {
  const total = calcTotal();
  const sc = drState.train ? drState.train.seatClasses[drState.selSeatClass] : null;
  document.getElementById('drPriceBig').textContent = formatPrice(total);
  document.getElementById('drPriceSub').textContent = sc
    ? `${drState.pax.adult + drState.pax.child} khách · ${sc.name}`
    : 'Chọn loại toa';
  document.getElementById('btnDrBack').style.display = drState.step > 1 ? '' : 'none';
  const nextBtn = document.getElementById('btnDrNext');
  nextBtn.textContent = drState.step === 3 ? '✓ Xác nhận đặt vé' : 'Tiếp theo →';
}

function drNext() {
  if (drState.step === 1)      drGoStep(2);
  else if (drState.step === 2) { if (!drValidateStep2()) return; drGoStep(3); }
  else if (drState.step === 3) drRenderSuccess();
}
function drBack() { if (drState.step > 1) drGoStep(drState.step - 1); }
function drGoStep(n) {
  drState.step = n; drUpdateStepBar(n); drRenderStep(n); drUpdateFooter();
  document.getElementById('drBody').scrollTop = 0;
}
function drRenderStep(n) {
  if (n === 1) drRenderSeatClass();
  if (n === 2) drRenderInfo();
  if (n === 3) drRenderPayment();
}

// STEP 1: Seat class + passengers
function drRenderSeatClass() {
  const t = drState.train;
  const seatHtml = t.seatClasses.map((sc, i) => `
    <div class="seat-type-card ${drState.selSeatClass === i ? 'selected' : ''}" onclick="drSelectSeatClass(${i})">
      <div class="seat-type-icon">${sc.icon}</div>
      <div class="seat-type-name">${sc.name}</div>
      <div class="seat-type-desc">${sc.desc}</div>
      <div class="seat-type-price">${formatPrice(sc.price)}/khách</div>
    </div>`).join('');

  const paxHtml = [
    { key: 'adult', label: 'Người lớn', sub: 'Từ 10 tuổi trở lên' },
    { key: 'child', label: 'Trẻ em',    sub: '3–9 tuổi (50%)' },
  ].map(p => `
    <div class="pax-row">
      <div><div class="pax-label">${p.label}</div><div class="pax-sub">${p.sub}</div></div>
      <div class="pax-control">
        <button class="pax-btn" onclick="changePax('${p.key}',-1)">−</button>
        <div class="pax-count" id="pax-${p.key}">${drState.pax[p.key]}</div>
        <button class="pax-btn" onclick="changePax('${p.key}',1)">+</button>
      </div>
    </div>`).join('');

  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">🚃 Loại toa / chỗ ngồi</div>
    <div class="seat-type-cards">${seatHtml}</div>
    <div class="dr-section-title">👥 Hành khách</div>
    <div>${paxHtml}</div>`;
}

function drSelectSeatClass(i) { drState.selSeatClass = i; drRenderSeatClass(); drUpdateFooter(); }
function changePax(key, delta) {
  const next = drState.pax[key] + delta;
  if (key === 'adult' && next < 1) return;
  if (next < 0) return;
  drState.pax[key] = next;
  document.getElementById(`pax-${key}`).textContent = next;
  drUpdateFooter();
}

// STEP 2: Info
function drRenderInfo() {
  const f = drState.form;
  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">👤 Thông tin hành khách chính</div>
    <div class="dr-form-row">
      <div class="dr-form-group">
        <div class="dr-label">Họ</div>
        <input class="dr-input" id="drLastName" placeholder="Nguyễn" value="${f.lastName}" oninput="drState.form.lastName=this.value">
        <div class="dr-err" id="errLN">Vui lòng nhập họ</div>
      </div>
      <div class="dr-form-group">
        <div class="dr-label">Tên</div>
        <input class="dr-input" id="drFirstName" placeholder="Văn A" value="${f.firstName}" oninput="drState.form.firstName=this.value">
        <div class="dr-err" id="errFN">Vui lòng nhập tên</div>
      </div>
    </div>
    <div class="dr-form-group">
      <div class="dr-label">Số CCCD / Hộ chiếu</div>
      <input class="dr-input" id="drIdCard" placeholder="0123456789" value="${f.idCard}" oninput="drState.form.idCard=this.value">
      <div class="dr-err" id="errID">Vui lòng nhập số CCCD</div>
    </div>
    <div class="dr-form-group">
      <div class="dr-label">Số điện thoại</div>
      <input class="dr-input" id="drPhone" placeholder="09x xxx xxxx" value="${f.phone}" oninput="drState.form.phone=this.value">
      <div class="dr-err" id="errPhone">Số điện thoại không hợp lệ</div>
    </div>
    <div class="dr-form-group">
      <div class="dr-label">Email nhận vé</div>
      <input class="dr-input" id="drEmail" placeholder="email@example.com" value="${f.email}" oninput="drState.form.email=this.value">
      <div class="dr-err" id="errEmail">Email không hợp lệ</div>
    </div>
    <div class="dr-section-title" style="margin-top:8px;">🎫 Mã giảm giá</div>
    <div class="voucher-wrap">
      <input class="voucher-input" id="voucherInput" placeholder="VD: VEXE50K" value="${drState.voucherApplied ? 'VEXE50K' : ''}">
      <button class="btn-voucher" onclick="applyVoucher()">Áp dụng</button>
    </div>
    <div class="voucher-success" id="voucherSuccess" style="${drState.voucherApplied ? 'display:block' : ''}">
      ✅ Đã giảm 50.000đ từ mã VEXE50K!
    </div>`;
}

function applyVoucher() {
  const val = document.getElementById('voucherInput').value.trim().toUpperCase();
  if (val === 'VEXE50K') {
    drState.voucherApplied = true; drState.discount = 50000;
    document.getElementById('voucherSuccess').style.display = 'block';
    drUpdateFooter();
  } else {
    const inp = document.getElementById('voucherInput');
    inp.classList.add('has-error');
    setTimeout(() => inp?.classList.remove('has-error'), 1500);
  }
}

function drValidateStep2() {
  const f = drState.form; let ok = true;
  const showErr = (errId, inpId) => { document.getElementById(errId).style.display='block'; document.getElementById(inpId)?.classList.add('has-error'); ok=false; };
  if (!f.lastName.trim())  showErr('errLN','drLastName');
  if (!f.firstName.trim()) showErr('errFN','drFirstName');
  if (!f.idCard.trim())    showErr('errID','drIdCard');
  if (!/^0[3-9]\d{8}$/.test(f.phone.replace(/\s/g,''))) showErr('errPhone','drPhone');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) showErr('errEmail','drEmail');
  return ok;
}

// STEP 3: Payment
function drRenderPayment() {
  const t = drState.train;
  const sc    = t.seatClasses[drState.selSeatClass];
  const total = calcTotal();
  const paxCount = drState.pax.adult + drState.pax.child;

  const payHtml = PAY_DATA.map((p, i) => `
    <div class="pay-method ${drState.selPay === i ? 'selected' : ''}" onclick="drSelectPay(${i})">
      <div class="pay-icon" style="background:${p.bg};color:${p.color};">${p.label.substring(0,4)}</div>
      <div><div class="pay-method-name">${p.label}</div><div class="pay-method-sub">${p.sub}</div></div>
      <div class="pay-radio">${drState.selPay === i ? '<div class="pay-radio-dot"></div>' : ''}</div>
    </div>`).join('');

  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">📋 Tóm tắt đặt vé</div>
    <div class="order-summary">
      <div class="order-header">
        <div class="order-company">${t.trainNum} · ${t.trainName}</div>
        <div class="order-badge">${sc.name}</div>
      </div>
      <div class="order-body">
        <div class="order-row"><span class="order-key">Tuyến đường</span><span class="order-val">${t.depStation} → ${t.arrStation}</span></div>
        <div class="order-row"><span class="order-key">Giờ chạy</span><span class="order-val">${t.depTime} → ${t.arrTime} (${t.duration})</span></div>
        <div class="order-row"><span class="order-key">Loại toa</span><span class="order-val">${sc.icon} ${sc.name}</span></div>
        <div class="order-row"><span class="order-key">Số khách</span><span class="order-val">${paxCount} người</span></div>
        <div class="order-row"><span class="order-key">Giá gốc</span><span class="order-val">${formatPrice(sc.price * (drState.pax.adult + drState.pax.child * 0.5))}</span></div>
        ${drState.voucherApplied ? `<div class="order-row"><span class="order-key" style="color:#16A34A;">Giảm giá</span><span class="order-val" style="color:#16A34A;">-${formatPrice(drState.discount)}</span></div>` : ''}
      </div>
      <div class="order-total">
        <div class="order-total-label">Tổng thanh toán</div>
        <div class="order-total-price">${formatPrice(total)}</div>
      </div>
    </div>
    <div class="dr-section-title">💳 Phương thức thanh toán</div>
    <div class="pay-methods">${payHtml}</div>`;
}

function drSelectPay(i) { drState.selPay = i; drRenderPayment(); }

// SUCCESS
function drRenderSuccess() {
  const t     = drState.train;
  const sc    = t.seatClasses[drState.selSeatClass];
  const total = calcTotal();
  const code  = 'VX' + Math.random().toString(36).substring(2, 8).toUpperCase();
  const qr    = Array(36).fill(0).map(() => Math.random() > 0.45 ? 1 : 0);

  document.getElementById('drFooter').innerHTML = `
    <button class="btn-download" onclick="closeDrawer()">← Về trang kết quả</button>`;

  document.getElementById('drBody').innerHTML = `
    <div class="success-screen">
      <div class="success-check">✓</div>
      <div class="success-title">Đặt vé thành công!</div>
      <div class="success-sub">Vé điện tử đã gửi về email của bạn 📧</div>
      <div class="e-ticket">
        <div class="e-ticket-header">
          <div class="e-ticket-logo">Vé<span>Xe</span></div>
          <div class="e-ticket-code">Mã vé: ${code}</div>
        </div>
        <div class="e-ticket-body">
          <div class="e-ticket-route">
            <div class="e-ticket-station">${t.depStation}</div>
            <div class="e-ticket-arrow">🚂</div>
            <div class="e-ticket-station">${t.arrStation}</div>
          </div>
          <div class="e-ticket-rows">
            <div class="e-ticket-row"><span class="e-ticket-key">Tàu</span><span class="e-ticket-val">${t.trainNum} · ${t.typeLabel}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Giờ đi</span><span class="e-ticket-val">${t.depTime} · ${new Date().toLocaleDateString('vi-VN')}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Loại toa</span><span class="e-ticket-val">${sc.icon} ${sc.name}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Thanh toán</span><span class="e-ticket-val">${PAY_DATA[drState.selPay].label}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Tổng</span><span class="e-ticket-val" style="color:var(--rail);">${formatPrice(total)}</span></div>
          </div>
          <div class="e-ticket-divider">
            <div class="qr-placeholder">
              ${qr.map(c => `<div class="qr-cell" style="background:${c ? 'var(--text-dark)' : 'transparent'};"></div>`).join('')}
            </div>
          </div>
          <div style="text-align:center;font-size:11px;color:var(--gray);margin-top:6px;">Xuất trình QR tại ga tàu</div>
        </div>
      </div>
      <button class="btn-download">📥 Tải vé PDF</button>
    </div>`;
  drUpdateStepBar(4);
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
initPage();