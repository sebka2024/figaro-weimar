// Datenmodell: Leistungen (Richtwerte für das Gespräch mit Annett Wagner)
const SERVICES = [
  // Damen
  { id: 'damen-wsf-kurz', category: 'damen', name: 'Waschen, Schneiden & Föhnen (kurz–mittel)', duration: '45 Min.', price: 'ab 48 €', numericPrice: 48, consult: false },
  { id: 'damen-wsf-lang', category: 'damen', name: 'Waschen, Schneiden & Föhnen (lang)', duration: '60 Min.', price: 'ab 58 €', numericPrice: 58, consult: false },
  { id: 'damen-neuschnitt', category: 'damen', name: 'Typveränderung / Neuschnitt inkl. Beratung', duration: '60 Min.', price: 'ab 64 €', numericPrice: 64, consult: false },
  { id: 'damen-foehnen', category: 'damen', name: 'Waschen & Styling / Föhnen', duration: '30 Min.', price: 'ab 29 €', numericPrice: 29, consult: false },

  // Farbe & Strähnen
  { id: 'farbe-ansatz', category: 'farbe', name: 'Ansatzfarbe inkl. Pflege & Föhnen', duration: '90 Min.', price: 'ab 68 €', numericPrice: 68, consult: false },
  { id: 'farbe-toenung', category: 'farbe', name: 'Glanztönung / Glossing', duration: '45 Min.', price: 'ab 42 €', numericPrice: 42, consult: false },
  { id: 'farbe-straehnen', category: 'farbe', name: 'Klassische Foliensträhnen (Oberkopf)', duration: '105 Min.', price: 'ab 79 €', numericPrice: 79, consult: false },
  { id: 'farbe-balayage', category: 'farbe', name: 'Balayage / Komplexe Farbveränderung', duration: '15 Min. Vorberatung', price: 'nach Aufwand', numericPrice: 0, consult: true },

  // Herren & Kinder
  { id: 'herren-wsf', category: 'herren', name: 'Herren Waschen, Schneiden & Styling', duration: '30 Min.', price: 'ab 29 €', numericPrice: 29, consult: false },
  { id: 'herren-trocken', category: 'herren', name: 'Herren Maschinenschnitt / Konturen', duration: '20 Min.', price: 'ab 21 €', numericPrice: 21, consult: false },
  { id: 'kinder-schnitt', category: 'herren', name: 'Kinderhaarschnitt (bis 12 Jahre)', duration: '25 Min.', price: 'ab 19 €', numericPrice: 19, consult: false },

  // Braut & Styling
  { id: 'anlass-hochstecken', category: 'anlass', name: 'Festliche Hochsteckfrisur / Gala-Styling', duration: '60 Min.', price: 'ab 65 €', numericPrice: 65, consult: false },
  { id: 'anlass-braut', category: 'anlass', name: 'Brautpaket (Probefrisur & Hochzeitstag)', duration: '15 Min. Vorberatung', price: 'auf Anfrage', numericPrice: 0, consult: true },
  { id: 'anlass-makeup', category: 'anlass', name: 'Tages- oder Abend-Make-up', duration: '30 Min.', price: 'ab 35 €', numericPrice: 35, consult: false },

  // Pflege & Extras
  { id: 'pflege-kur', category: 'pflege', name: 'Intensive Aufbau-Haarkur inkl. Kopfmassage', duration: '15 Min.', price: '16 €', numericPrice: 16, consult: false },
  { id: 'pflege-brauen', category: 'pflege', name: 'Augenbrauen formen & färben', duration: '15 Min.', price: '18 €', numericPrice: 18, consult: false },
  { id: 'pflege-wimpern', category: 'pflege', name: 'Wimpern färben', duration: '15 Min.', price: '14 €', numericPrice: 14, consult: false },
  { id: 'beratung', category: 'pflege', name: 'Persönliches Beratungsgespräch (Farbe / Schnitt)', duration: '15 Min.', price: 'Kostenfrei', numericPrice: 0, consult: true }
];

// Datenmodell: Kuratierter Click & Collect Shop (10–25 Bestseller im echten Betrieb)
const PRODUCTS = [
  {
    id: 'prod-shampoo-feucht',
    category: 'reinigung',
    name: 'Feuchtigkeits-Shampoo „Sanfte Seide“',
    size: '250 ml',
    basePrice: '9,80 € / 100 ml',
    price: 24.50,
    tip: 'Ideal bei trockenem oder coloriertem Haar – sparsam dosieren und zweimal sanft aufschäumen.'
  },
  {
    id: 'prod-maske-aufbau',
    category: 'reinigung',
    name: 'Intensiv-Aufbaumaske mit Keratin',
    size: '200 ml',
    basePrice: '14,95 € / 100 ml',
    price: 29.90,
    tip: '1× pro Woche ins handtuchtrockene Haar geben, 5 Minuten wirken lassen – für sofortige Kämmbarkeit.'
  },
  {
    id: 'prod-hitzeschutz',
    category: 'styling',
    name: 'Leichtes Hitzeschutz-Spray (bis 220 °C)',
    size: '150 ml',
    basePrice: '14,60 € / 100 ml',
    price: 21.90,
    tip: 'Unverzichtbar vor Föhn oder Glätteisen – beschwert selbst feines Haar nicht.'
  },
  {
    id: 'prod-haaroel',
    category: 'styling',
    name: 'Glanz- & Spitzenpflege-Öl',
    size: '100 ml',
    basePrice: '28,00 € / 100 ml',
    price: 28.00,
    tip: '1–2 Tropfen in die trockenen Spitzen einarbeiten für natürlichen Glanz ohne Frizz.'
  },
  {
    id: 'prod-buerste',
    category: 'styling',
    name: 'Holz-Pflegebürste mit Naturborsten',
    size: '1 Stück',
    basePrice: 'Handgefertigt',
    price: 32.00,
    tip: 'Verteilt natürliche Pflegestoffe sanft bis in die Spitzen und schont die Haarstruktur.'
  },
  {
    id: 'prod-set-auszeit',
    category: 'sets',
    name: 'Geschenkset „Weimarer Auszeit“',
    size: 'Shampoo + Maske + Reisegröße',
    basePrice: 'Geschenkfertig verpackt',
    price: 49.00,
    tip: 'Unser beliebtestes Geschenkset – auf Wunsch kombiniert mit einem Figaro-Wertgutschein.'
  }
];

// Zustand
const state = {
  activeServiceCategory: 'damen',
  activeShopCategory: 'all',
  voucher: {
    amount: 50,
    label: 'Wertgutschein',
    recipient: '',
    delivery: 'pdf',
    message: ''
  },
  booking: {
    step: 1,
    serviceId: SERVICES[0].id,
    dateIndex: 0,
    time: null,
    dates: []
  },
  cart: []
};

// Hilfsfunktionen
const formatEuro = (val) => val.toFixed(2).replace('.', ',') + ' €';

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { toast.hidden = true; }, 3200);
}

// Öffnungszeiten-konforme Tage generieren (Mo & So geschlossen, Di–Sa offen)
function buildUpcomingSalonDays(count = 5) {
  const days = [];
  const weekdayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const monthNames = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow >= 2 && dow <= 6) {
      const isSat = dow === 6;
      const slots = isSat
        ? ['08:30', '09:30', '10:30', '11:30']
        : ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '17:45'];
      days.push({
        dateObj: new Date(cursor),
        weekday: weekdayNames[dow],
        dayNum: cursor.getDate(),
        month: monthNames[cursor.getMonth()],
        label: `${weekdayNames[dow]}, ${cursor.getDate()}. ${monthNames[cursor.getMonth()]}`,
        slots
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

// 1. Leistungen rendern
function renderServices() {
  const list = document.getElementById('serviceList');
  const filtered = SERVICES.filter((s) => s.category === state.activeServiceCategory);
  list.innerHTML = filtered.map((s) => `
    <article class="service-card">
      <div>
        <h3>${s.name}</h3>
        <div class="service-card__meta">
          <span>Dauer: ${s.duration}</span>
          ${s.consult ? '<span class="badge badge--consult">Vorab-Beratung</span>' : '<span class="badge">Direkt buchbar</span>'}
        </div>
      </div>
      <div class="service-card__right">
        <span class="service-card__price">${s.price}</span>
        <button class="btn btn--sm btn--outline" data-open-booking="${s.id}" type="button">
          ${s.consult ? 'Beratung' : 'Buchen'}
        </button>
      </div>
    </article>
  `).join('');
}

// 2. Shop-Produkte rendern
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const filtered = state.activeShopCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === state.activeShopCategory);

  grid.innerHTML = filtered.map((p) => `
    <article class="product-card">
      <div>
        <div class="product-card__head">
          <h3>${p.name}</h3>
          <span class="product-card__size">${p.size}</span>
        </div>
        <p class="product-card__tip"><strong>Annetts Tipp:</strong> ${p.tip}</p>
      </div>
      <div class="product-card__footer">
        <div>
          <span class="product-card__price">${formatEuro(p.price)}</span>
          <span class="product-card__base">${p.basePrice}</span>
        </div>
        <button class="btn btn--sm btn--primary" data-add-product="${p.id}" type="button">Reservieren</button>
      </div>
    </article>
  `).join('');
}

// 3. Gutschein-Live-Vorschau
function updateVoucherPreview() {
  document.getElementById('previewAmount').textContent = `${state.voucher.amount} €`;
  document.getElementById('previewType').textContent = state.voucher.label;
  document.getElementById('previewDelivery').textContent =
    state.voucher.delivery === 'pdf' ? 'Sofort-PDF' : 'Abholung im Salon';
  document.getElementById('previewRecipient').textContent =
    state.voucher.recipient.trim() || 'Einen besonderen Menschen';
  document.getElementById('previewMessage').textContent =
    state.voucher.message.trim()
      ? `„${state.voucher.message.trim()}“`
      : '„Gönn dir eine entspannte Auszeit im Haarstudio Figaro.“';
}

// 4. Warenkorb-Logik
function addToCart(item) {
  const existing = state.cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  renderCart();
  showToast(`„${item.name}“ wurde hinzugefügt.`);
}

function updateCartQty(id, delta) {
  const idx = state.cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const badge = document.getElementById('cartCount');
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);

  badge.textContent = totalQty;
  badge.hidden = totalQty === 0;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <p style="text-align:center; padding: 2rem 0;">
        Ihr Warenkorb ist noch leer.<br />
        Entdecken Sie unsere <strong>Online-Gutscheine</strong> oder kuratierte <strong>Salon-Pflegeprodukte</strong>.
      </p>`;
    footer.hidden = true;
    return;
  }

  container.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p class="cart-item__sub">${item.meta}</p>
        <div class="qty-ctrl">
          <button type="button" data-qty-id="${item.id}" data-qty-delta="-1" aria-label="Menge verringern">−</button>
          <span>${item.qty}</span>
          <button type="button" data-qty-id="${item.id}" data-qty-delta="1" aria-label="Menge erhöhen">+</button>
        </div>
      </div>
      <strong>${formatEuro(item.price * item.qty)}</strong>
    </div>
  `).join('');

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const pickupMode = document.getElementById('pickupMode').value;
  const onlyDigital = state.cart.every((i) => i.isDigital);
  const shipping = (pickupMode === 'shipping' && !onlyDigital && subtotal < 49) ? 4.90 : 0;

  document.getElementById('cartSubtotal').textContent = formatEuro(subtotal);
  document.getElementById('cartShipping').textContent = shipping === 0 ? '0,00 € (Kostenfrei)' : formatEuro(shipping);
  document.getElementById('cartGrandTotal').textContent = formatEuro(subtotal + shipping);
  footer.hidden = false;
}

// 5. Buchungs-Modal-Logik
function initBookingSelect() {
  const select = document.getElementById('bookingServiceSelect');
  select.innerHTML = SERVICES.map((s) =>
    `<option value="${s.id}">${s.name} (${s.price} · ${s.duration})</option>`
  ).join('');
}

function updateBookingServiceSummary() {
  const service = SERVICES.find((s) => s.id === state.booking.serviceId) || SERVICES[0];
  document.getElementById('bookingServiceSummary').innerHTML = `
    <strong>${service.name}</strong><br />
    Dauer: ${service.duration} · Preisorientierung: <strong>${service.price}</strong>
  `;
  document.getElementById('bookingSmartNotice').hidden = !service.consult;
}

function renderBookingDatesAndTimes() {
  const dateStrip = document.getElementById('dateStrip');
  const timeGrid = document.getElementById('timeGrid');
  const currentDay = state.booking.dates[state.booking.dateIndex];

  dateStrip.innerHTML = state.booking.dates.map((d, i) => `
    <button type="button" class="date-btn ${i === state.booking.dateIndex ? 'is-selected' : ''}" data-date-idx="${i}">
      <span>${d.weekday}</span>
      <strong>${d.dayNum}. ${d.month}</strong>
    </button>
  `).join('');

  timeGrid.innerHTML = currentDay.slots.map((t) => `
    <button type="button" class="time-btn ${t === state.booking.time ? 'is-selected' : ''}" data-time-val="${t}">
      ${t} Uhr
    </button>
  `).join('');

  document.getElementById('toStep3Btn').disabled = !state.booking.time;
}

function setBookingStep(step) {
  state.booking.step = step;
  document.querySelectorAll('[data-step-panel]').forEach((panel) => {
    panel.hidden = Number(panel.dataset.stepPanel) !== step;
  });
  document.querySelectorAll('#bookingStepper .step').forEach((el) => {
    const s = Number(el.dataset.step);
    el.classList.toggle('is-active', s === step);
    el.classList.toggle('is-done', s < step);
  });

  if (step === 2) {
    renderBookingDatesAndTimes();
  }
  if (step === 3) {
    const service = SERVICES.find((s) => s.id === state.booking.serviceId);
    const day = state.booking.dates[state.booking.dateIndex];
    document.getElementById('bookingRecap').innerHTML = `
      <strong>${service.name}</strong><br />
      ${day.label} um <strong>${state.booking.time} Uhr</strong> · Haarstudio Figaro, Martersteigstraße 11
    `;
  }
}

function openBookingModal(preselectId) {
  if (preselectId && SERVICES.some((s) => s.id === preselectId)) {
    state.booking.serviceId = preselectId;
  }
  document.getElementById('bookingServiceSelect').value = state.booking.serviceId;
  updateBookingServiceSummary();
  state.booking.time = null;
  setBookingStep(1);
  document.getElementById('bookingModal').hidden = false;
}

function downloadIcsFile() {
  const service = SERVICES.find((s) => s.id === state.booking.serviceId);
  const day = state.booking.dates[state.booking.dateIndex];
  const [hh, mm] = (state.booking.time || '10:00').split(':').map(Number);
  const start = new Date(day.dateObj);
  start.setHours(hh, mm, 0, 0);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Haarstudio Figaro Weimar//DE',
    'BEGIN:VEVENT',
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:Friseurtermin – Haarstudio Figaro (${service.name})`,
    'LOCATION:Haarstudio Figaro, Martersteigstraße 11, 99423 Weimar',
    'DESCRIPTION:Ihr Termin bei Annett Wagner. Telefon: 03643 908099.',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'termin-haarstudio-figaro-weimar.ics';
  a.click();
  URL.revokeObjectURL(url);
}

// Initialisierung & Event-Listener
document.addEventListener('DOMContentLoaded', () => {
  state.booking.dates = buildUpcomingSalonDays(5);
  document.getElementById('nextSlotText').textContent =
    `${state.booking.dates[0].label} · ${state.booking.dates[0].slots[1] || state.booking.dates[0].slots[0]} Uhr`;

  renderServices();
  renderProducts();
  initBookingSelect();
  updateVoucherPreview();
  renderCart();

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mainNav.classList.remove('is-open'));
  });

  // Service-Tabs
  document.getElementById('serviceTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    state.activeServiceCategory = tab.dataset.category;
    document.querySelectorAll('#serviceTabs .tab').forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderServices();
  });

  // Shop-Tabs
  document.getElementById('shopTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    state.activeShopCategory = tab.dataset.shopCat;
    document.querySelectorAll('#shopTabs .tab').forEach((t) => t.classList.toggle('is-active', t === tab));
    renderProducts();
  });

  // Delegated clicks (Buchen & Produkt hinzufügen)
  document.body.addEventListener('click', (e) => {
    const bookBtn = e.target.closest('[data-open-booking]');
    if (bookBtn) {
      openBookingModal(bookBtn.dataset.openBooking || null);
      return;
    }
    const prodBtn = e.target.closest('[data-add-product]');
    if (prodBtn) {
      const prod = PRODUCTS.find((p) => p.id === prodBtn.dataset.addProduct);
      if (prod) {
        addToCart({
          id: prod.id,
          name: prod.name,
          price: prod.price,
          meta: `Click & Collect · ${prod.size}`,
          isDigital: false
        });
      }
      return;
    }
    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
    }
  });

  // Gutschein-Konfigurator
  document.getElementById('voucherAmountChips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.voucher.amount = Number(chip.dataset.voucherVal);
    state.voucher.label = chip.dataset.voucherLabel;
    document.querySelectorAll('#voucherAmountChips .chip').forEach((c) => c.classList.toggle('is-active', c === chip));
    updateVoucherPreview();
  });

  document.getElementById('voucherRecipient').addEventListener('input', (e) => {
    state.voucher.recipient = e.target.value;
    updateVoucherPreview();
  });
  document.getElementById('voucherDelivery').addEventListener('change', (e) => {
    state.voucher.delivery = e.target.value;
    updateVoucherPreview();
  });
  document.getElementById('voucherMessage').addEventListener('input', (e) => {
    state.voucher.message = e.target.value;
    updateVoucherPreview();
  });

  document.getElementById('voucherForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const deliveryLabel = state.voucher.delivery === 'pdf' ? 'Sofort-PDF per E-Mail' : 'Kuvert zur Abholung';
    const recipient = state.voucher.recipient.trim() || 'Ohne Namensangabe';
    addToCart({
      id: `voucher-${state.voucher.amount}-${state.voucher.delivery}-${recipient}`,
      name: `Gutschein ${state.voucher.amount} € (${state.voucher.label})`,
      price: state.voucher.amount,
      meta: `${deliveryLabel} · Für: ${recipient}`,
      isDigital: state.voucher.delivery === 'pdf'
    });
    document.getElementById('cartDrawer').hidden = false;
  });

  // Buchungs-Modal Events
  document.getElementById('bookingServiceSelect').addEventListener('change', (e) => {
    state.booking.serviceId = e.target.value;
    updateBookingServiceSummary();
  });
  document.getElementById('toStep2Btn').addEventListener('click', () => setBookingStep(2));
  document.getElementById('backToStep1Btn').addEventListener('click', () => setBookingStep(1));
  document.getElementById('toStep3Btn').addEventListener('click', () => setBookingStep(3));
  document.getElementById('backToStep2Btn').addEventListener('click', () => setBookingStep(2));

  document.getElementById('dateStrip').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-date-idx]');
    if (!btn) return;
    state.booking.dateIndex = Number(btn.dataset.dateIdx);
    state.booking.time = null;
    renderBookingDatesAndTimes();
  });
  document.getElementById('timeGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-time-val]');
    if (!btn) return;
    state.booking.time = btn.dataset.timeVal;
    renderBookingDatesAndTimes();
  });

  document.getElementById('bookingConfirmForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const service = SERVICES.find((s) => s.id === state.booking.serviceId);
    const day = state.booking.dates[state.booking.dateIndex];
    const sms = document.getElementById('smsReminder').checked;
    document.getElementById('bookingSuccessText').innerHTML = `
      Vielen Dank, <strong>${name}</strong>! Wir freuen uns auf Sie am <strong>${day.label} um ${state.booking.time} Uhr</strong> für <em>${service.name}</em>.<br />
      ${sms ? 'Sie erhalten 24 Stunden vorab eine kostenfreie SMS-Erinnerung.' : ''}
    `;
    setBookingStep(4);
  });

  document.getElementById('downloadIcsBtn').addEventListener('click', downloadIcsFile);

  // Cart & Modals schließen / öffnen
  document.getElementById('openCartBtn').addEventListener('click', () => {
    document.getElementById('cartDrawer').hidden = false;
  });
  document.querySelectorAll('[data-close-cart]').forEach((el) => {
    el.addEventListener('click', () => { document.getElementById('cartDrawer').hidden = true; });
  });
  document.getElementById('pickupMode').addEventListener('change', renderCart);
  document.getElementById('checkoutDemoBtn').addEventListener('click', () => {
    state.cart = [];
    renderCart();
    document.getElementById('cartDrawer').hidden = true;
    showToast('Demo-Bestellung abgeschlossen! Bestätigung & PDF-Gutschein wurden simuliert.');
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => { document.getElementById('bookingModal').hidden = true; });
  });

  document.getElementById('openRecipeDemo').addEventListener('click', () => {
    document.getElementById('recipeModal').hidden = false;
  });
  document.querySelectorAll('[data-close-recipe]').forEach((el) => {
    el.addEventListener('click', () => { document.getElementById('recipeModal').hidden = true; });
  });

  document.getElementById('openLegalBtn').addEventListener('click', () => {
    document.getElementById('legalModal').hidden = false;
  });
  document.querySelectorAll('[data-close-legal]').forEach((el) => {
    el.addEventListener('click', () => { document.getElementById('legalModal').hidden = true; });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('bookingModal').hidden = true;
      document.getElementById('cartDrawer').hidden = true;
      document.getElementById('recipeModal').hidden = true;
      document.getElementById('legalModal').hidden = true;
    }
  });
});
