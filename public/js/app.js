/**
 * ==============================================================================
 * The Hype Social - Production Front-End Application
 * Surat (HQ), Gujarat, India
 *
 * 100% Live Data via Supabase (Auth, PostgreSQL, Row-Level Security)
 * Zero fake/demo placeholder records.
 * ==============================================================================
 */

const CO = [
  ['#FF3B30', '#0E0A09'],
  ['#0E0A09', '#FF4E42'],
  ['#FF3B30', '#FF8E85'],
  ['#181312', '#FF3B30']
];

const AGENCY_USPS = [
  {
    tag: '01 · Direct Access',
    title: 'Founder-Led Execution',
    desc: 'You collaborate directly with our creative and performance team—no layers of account managers slowing down your launch.'
  },
  {
    tag: '02 · Focused Sprints',
    title: '2–6 Week Delivery',
    desc: 'Every engagement is structured as a clear sprint with defined deliverables, weekly check-ins, and predictable launch timelines.'
  },
  {
    tag: '03 · Clear Pricing',
    title: 'Transparent INR & USD Rates',
    desc: 'Upfront package rates and scoped custom proposals with zero hidden retainers or surprise agency markups.'
  },
  {
    tag: '04 · Client Portal',
    title: 'Live Brief Tracking',
    desc: 'Submit your brief, update deliverables, and see status updates and creative director feedback in one clean dashboard.'
  }
];

const AGENCY_FAQS = [
  {
    q: 'How do we start a project with The Hype Social?',
    a: 'You can either send a quick inquiry on the Contact page or create a free Client Account to submit a structured project brief. We review every request within one business day.'
  },
  {
    q: 'Are paid ad budgets (Meta / Google) included in package pricing?',
    a: 'No. Package rates cover creative production, strategy, campaign setup, and management. Your ad spend goes directly to your Meta, Google, or quick-commerce ad accounts.'
  },
  {
    q: 'Do you work with brands outside Surat or outside India?',
    a: 'Yes. While our studio is based in Surat, Gujarat, we work remotely with D2C, retail, and service brands across India as well as international clients in USD.'
  },
  {
    q: 'What if we need a custom scope instead of a fixed package?',
    a: 'Use the Contact page and choose "General Inquiry / Custom Retainer" (or "Custom Quote" on any service). Share your goals and timeline, and we will prepare a tailored scope.'
  },
  {
    q: 'How do revisions and creative approvals work?',
    a: 'Every sprint includes structured review checkpoints. Once you submit a brief in your Client Dashboard, our directors share notes and approval statuses directly inside your workspace.'
  },
  {
    q: 'Can we sign up and test the client portal before committing?',
    a: 'Yes. Creating an account is free—you can explore the Client Dashboard, draft a brief, or update deliverables before kicking off production.'
  }
];

const CORE_SERVICES = [
  {
    id: 1,
    title: 'Social Media Management',
    price_inr: '₹7,500/month',
    price_usd: '',
    duration: 'Monthly',
    description: 'End-to-end daily management, content calendars, community engagement, and growth tracking across Instagram, LinkedIn, and Facebook.',
    features: [
      'Monthly content & posting calendar',
      'Captions, hashtags & trend alignment',
      'Community & DM/comment management',
      'Monthly performance insights report'
    ],
    is_featured: true
  },
  {
    id: 2,
    title: 'Content Creation',
    price_inr: '₹6,000/month',
    price_usd: '',
    duration: 'Monthly',
    description: 'Reels, short-form video hooks, product storytelling, and platform-native shoots built to drive organic reach and saves.',
    features: [
      'Reels & short-form video scripting',
      'Hooks, editing & motion graphics',
      'Product & lifestyle visual storytelling',
      'Platform-native repurposing'
    ],
    is_featured: false
  },
  {
    id: 3,
    title: 'Creative Designing',
    price_inr: '₹4,000/month',
    price_usd: '',
    duration: 'Monthly',
    description: 'Scroll-stopping visual design for social feeds, carousels, ad creatives, campaign banners, and brand collaterals.',
    features: [
      'Static posts & multi-slide carousels',
      'High-converting Meta ad creatives',
      'Story templates & highlight covers',
      'Print & digital launch collaterals'
    ],
    is_featured: false
  },
  {
    id: 4,
    title: 'Paid Advertising (Meta Ads)',
    price_inr: '₹4,000/month',
    price_usd: '',
    duration: 'Monthly',
    description: 'ROI-focused Meta Ads campaigns engineered for qualified leads, store traffic, and D2C conversions.',
    features: [
      'Meta Ads Manager campaign setup',
      'Audience research & funnel targeting',
      'Creative A/B testing & bid optimization',
      'Weekly ROAS & CPL tracking'
    ],
    is_featured: false
  },
  {
    id: 5,
    title: 'Branding & Brand Identity',
    price_inr: '₹7,500/project',
    price_usd: '',
    duration: 'Per Project',
    description: 'Complete brand identity systems—logos, color palettes, typography, visual direction, and cohesive brand guidelines.',
    features: [
      'Logo suite & visual identity system',
      'Color palette & typography hierarchy',
      'Tone of voice & brand positioning',
      'Ready-to-use brand stylebook'
    ],
    is_featured: false
  },
  {
    id: 6,
    title: 'SEO & Digital Strategy',
    price_inr: '₹6,000/month',
    price_usd: '',
    duration: 'Monthly',
    description: 'Search engine optimization, technical audits, keyword roadmaps, and full-funnel digital growth strategy.',
    features: [
      'On-page & technical SEO optimization',
      'Keyword & competitor gap research',
      'Full-funnel growth & content roadmap',
      'Analytics & conversion tracking setup'
    ],
    is_featured: false
  },
  {
    id: 7,
    title: 'Complete Growth Suite (All-In-One)',
    price_inr: '₹15,000/month',
    price_usd: '',
    duration: 'Monthly',
    description: 'Our biggest, everything-covered flagship plan combining Social Media Management, Content Creation, Creative Designing, Meta Ads, Branding Support, and SEO & Digital Strategy.',
    features: [
      'Complete Social Media Management & daily community handling',
      'Reels & short-form video Content Creation',
      'Custom Creative Designing for posts, carousels & ads',
      'Paid Advertising (Meta Ads) campaign setup & optimization',
      'Brand Identity alignment + SEO & Digital Strategy',
      'Priority creative director review & unified monthly report'
    ],
    is_featured: true
  }
];

const MAX_ADMIN_ACCOUNTS = 4;

const DEFAULT_CONTACT_SETTINGS = {
  contact_email: 'hello@hypesocial.in',
  contact_phone: '+91 (0261) 400-8822',
  contact_address: 'VIP Road, Vesu, Surat, Gujarat 395007, India',
  contact_hours: 'Monday – Saturday, 10:00 AM – 7:00 PM IST',
  instagram_url: 'https://instagram.com',
  facebook_url: 'https://facebook.com',
  whatsapp_url: 'https://whatsapp.com'
};

const DRAFT_FIELDS = new Set([
  'ct-name', 'ct-email', 'ct-phone', 'ct-service', 'ct-subject', 'ct-message',
  'bf-title', 'bf-service', 'bf-custom-budget', 'bf-custom-desc', 'bf-deliv',
  'reg-name', 'reg-co', 'reg-biz-desc', 'reg-email', 'auth-email',
  'page-prof-name', 'page-prof-company', 'page-prof-desc',
  'srv-title', 'srv-currency', 'srv-amount', 'srv-dur-num', 'srv-dur-unit', 'srv-desc', 'srv-features',
  'wrk-title', 'wrk-client', 'wrk-region', 'wrk-cat', 'wrk-year', 'wrk-desc',
  'set-email', 'set-phone', 'set-address', 'set-hours', 'set-ig', 'set-fb', 'set-wa'
]);

const memoryDrafts = {};

function saveDraftField(id, value) {
  if (!DRAFT_FIELDS.has(id)) return;
  memoryDrafts[id] = value;
  try {
    localStorage.setItem(`hype_draft_${id}`, String(value));
  } catch {
    // Ignore storage quota errors
  }
}

function readDraftField(id) {
  try {
    const val = localStorage.getItem(`hype_draft_${id}`);
    if (val !== null) return val;
  } catch {
    // Fallback
  }
  return Object.prototype.hasOwnProperty.call(memoryDrafts, id) ? memoryDrafts[id] : null;
}

function clearDraftFields(prefixes) {
  const list = Array.isArray(prefixes) ? prefixes : [prefixes];
  for (const id of DRAFT_FIELDS) {
    if (list.some(p => id.startsWith(p))) {
      delete memoryDrafts[id];
      try {
        localStorage.removeItem(`hype_draft_${id}`);
      } catch {
        // Ignore
      }
    }
  }
}

function restoreFormDrafts() {
  for (const id of DRAFT_FIELDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const saved = readDraftField(id);
    if (saved === null) continue;
    if (id === 'bf-service' && state.preselectedService) continue;
    if (el.tagName === 'SELECT' && !Array.from(el.options || []).some(o => o.value === saved)) continue;
    el.value = saved;
    if (id === 'bf-service') {
      const selectedOpt = el.options?.[el.selectedIndex];
      const budget = selectedOpt?.getAttribute('data-budget');
      const budInput = $('#bf-budget');
      if (budInput && budget !== null) budInput.value = budget;
      toggleBriefPlanFields(el.value);
    }
    syncCustomSelectUI(el);
  }
  updateServiceAmountPreview('srv');
  updateServiceDurationPreview('srv');
}

function saveSessionNavState() {
  try {
    sessionStorage.setItem('hype_portal_state', JSON.stringify({
      portalView: state.portalView || '',
      adminTab: state.adminTab || 'briefs'
    }));
  } catch {
    // Ignore
  }
}

function restoreSessionNavState() {
  try {
    const raw = sessionStorage.getItem('hype_portal_state');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed?.portalView) state.portalView = parsed.portalView;
    if (parsed?.adminTab) state.adminTab = parsed.adminTab;
  } catch {
    // Ignore
  }
}

const state = {
  supabase: null,
  supabaseConfigured: false,
  supabaseUrl: '',
  supabaseAnonKey: '',
  oauthProviders: { google: null },
  isOffline: typeof navigator !== 'undefined' && navigator.onLine === false,
  authInitializing: true,
  loadingData: false,
  appError: '',
  currentUser: null,
  services: [...CORE_SERVICES],
  works: [],
  userBriefs: [],
  allBriefs: [],
  inquiries: [],
  clients: [],
  siteSettings: { ...DEFAULT_CONTACT_SETTINGS },
  currencyMode: 'both',
  portalView: '',
  notifOpen: false,
  adminTab: 'briefs',
  editingBriefStatusId: null,
  authTab: 'login',
  authNotice: '',
  resetSentEmail: '',
  forgotPrefillEmail: '',
  passwordRecoveryPending: false,
  authBusy: false,
  contactSubmitted: false,
  preselectedService: ''
};

const $ = (selector) => document.querySelector(selector);
const app = $('#app');
const toastEl = $('#toast');
const modalEl = $('#modal');
const memoryRateStore = {};

const IS_LOCAL_DEV = typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1)$/i.test(location.hostname || '');

function debugWarn(...args) {
  if (IS_LOCAL_DEV && typeof console !== 'undefined' && console.warn) {
    console.warn(...args);
  }
}

function sanitizeInputText(value, maxLen = 500) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<\s*\/?\s*script[^>]*>/gi, '')
    .trim()
    .slice(0, maxLen);
}

function sanitizeEmailInput(value) {
  return String(value ?? '')
    .replace(/[\s\u00A0\u200B-\u200D\uFEFF\u0000-\u001F\u007F]+/g, '')
    .replace(/<\s*\/?\s*script[^>]*>/gi, '')
    .toLowerCase()
    .slice(0, 160);
}

function isValidEmail(email) {
  const clean = sanitizeEmailInput(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

function getSafeUserError(err, fallback = 'Action could not be completed. Please try again.') {
  const raw = String(err?.message || err || '').trim();
  const lower = raw.toLowerCase();
  if (!raw) return fallback;
  if (lower.includes('rate limit') || lower.includes('too many inquiries')) {
    return 'Too many attempts detected. Please wait a minute and try again.';
  }
  if (lower.includes('maximum limit of 4 admin')) {
    return 'Maximum limit of 4 admin accounts reached.';
  }
  if (IS_LOCAL_DEV) return raw;
  return fallback;
}

function validateUploadFile(file, {
  maxBytes = 5 * 1024 * 1024,
  allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf']
} = {}) {
  if (!file) return { ok: false, error: 'No file selected.' };
  if (!allowedTypes.includes(file.type)) {
    return { ok: false, error: 'Unsupported file type.' };
  }
  if (Number(file.size || 0) <= 0 || Number(file.size) > maxBytes) {
    return { ok: false, error: `File must be smaller than ${Math.round(maxBytes / (1024 * 1024))} MB.` };
  }
  return { ok: true, error: '' };
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeExternalUrl(url, fallback = 'https://instagram.com') {
  const raw = String(url || '').trim();
  if (!raw) return fallback;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[a-z0-9.-]+\.[a-z]{2,}([\/?#].*)?$/i.test(raw)) return `https://${raw}`;
  return fallback;
}

function formatTelHref(phone) {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : 'tel:+912614008822';
}

function readRateEntry(key) {
  try {
    const raw = localStorage.getItem(`hype_rl_${key}`);
    if (raw) return JSON.parse(raw);
  } catch {
    // Fallback to in-memory store when storage is unavailable
  }
  return memoryRateStore[key] || { hits: [], blockedUntil: 0 };
}

function writeRateEntry(key, entry) {
  memoryRateStore[key] = entry;
  try {
    localStorage.setItem(`hype_rl_${key}`, JSON.stringify(entry));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function getRateLimitWaitSeconds(key, maxHits, windowMs) {
  const now = Date.now();
  const entry = readRateEntry(key);
  if (entry.blockedUntil && now < entry.blockedUntil) {
    return Math.ceil((entry.blockedUntil - now) / 1000);
  }
  const recentHits = (entry.hits || []).filter(ts => now - ts < windowMs);
  if (recentHits.length >= maxHits) {
    const waitMs = windowMs - (now - recentHits[0]);
    return Math.max(1, Math.ceil(waitMs / 1000));
  }
  return 0;
}

function recordRateHit(key, maxHits, windowMs, lockoutMs = 0) {
  const now = Date.now();
  const entry = readRateEntry(key);
  const recentHits = (entry.hits || []).filter(ts => now - ts < windowMs);
  recentHits.push(now);
  const blockedUntil = (lockoutMs && recentHits.length >= maxHits) ? (now + lockoutMs) : 0;
  writeRateEntry(key, { hits: recentHits, blockedUntil });
}

function clearRateEntry(key) {
  delete memoryRateStore[key];
  try {
    localStorage.removeItem(`hype_rl_${key}`);
  } catch {
    // Ignore
  }
}

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  requestAnimationFrame(() => {
    toastEl.classList.add('show');
  });
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toastEl.classList.remove('show');
    setTimeout(() => {
      if (!toastEl.classList.contains('show')) toastEl.hidden = true;
    }, 350);
  }, 2800);
}

let activeModalResolver = null;

function resolveActiveModal(result) {
  const resolve = activeModalResolver;
  activeModalResolver = null;
  if (modalEl?.open) modalEl.close();
  if (typeof resolve === 'function') {
    resolve(Boolean(result));
  }
}

function showCustomConfirm({
  badge = 'Confirmation',
  title = 'Confirm Action',
  message = '',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  danger = false
} = {}) {
  if (!modalEl) return Promise.resolve(false);
  if (typeof activeModalResolver === 'function') {
    activeModalResolver(false);
    activeModalResolver = null;
  }

  return new Promise((resolve) => {
    activeModalResolver = resolve;
    modalEl.innerHTML = `
      <span class="modal-badge">${escapeHtml(badge)}</span>
      <h3 class="modal-title">${escapeHtml(title)}</h3>
      <p class="modal-msg">${escapeHtml(message)}</p>
      <div class="modal-actions">
        <button type="button" class="btn w" id="custom-modal-cancel">${escapeHtml(cancelText)}</button>
        <button type="button" class="btn ${danger ? 'danger' : 'c'}" id="custom-modal-confirm">${escapeHtml(confirmText)}</button>
      </div>
    `;

    const cancelBtn = $('#custom-modal-cancel');
    const confirmBtn = $('#custom-modal-confirm');
    if (cancelBtn) cancelBtn.onclick = () => resolveActiveModal(false);
    if (confirmBtn) confirmBtn.onclick = () => resolveActiveModal(true);

    if (typeof modalEl.addEventListener === 'function') {
      const onClose = () => {
        if (typeof activeModalResolver === 'function') {
          const r = activeModalResolver;
          activeModalResolver = null;
          r(false);
        }
      };
      modalEl.addEventListener('close', onClose, { once: true });
    }

    if (typeof modalEl.showModal === 'function') {
      modalEl.showModal();
    } else {
      modalEl.open = true;
    }
  });
}

function showCustomNotice({
  badge = 'Notice',
  title = 'Attention Required',
  message = '',
  buttonText = 'OK'
} = {}) {
  if (!modalEl) {
    showToast(message || title);
    return Promise.resolve(true);
  }
  if (typeof activeModalResolver === 'function') {
    activeModalResolver(false);
    activeModalResolver = null;
  }

  return new Promise((resolve) => {
    activeModalResolver = resolve;
    modalEl.innerHTML = `
      <span class="modal-badge">${escapeHtml(badge)}</span>
      <h3 class="modal-title">${escapeHtml(title)}</h3>
      <p class="modal-msg">${escapeHtml(message)}</p>
      <div class="modal-actions">
        <button type="button" class="btn c" id="custom-modal-ok">${escapeHtml(buttonText)}</button>
      </div>
    `;
    const okBtn = $('#custom-modal-ok');
    if (okBtn) okBtn.onclick = () => resolveActiveModal(true);

    if (typeof modalEl.addEventListener === 'function') {
      modalEl.addEventListener('close', () => {
        if (typeof activeModalResolver === 'function') {
          const r = activeModalResolver;
          activeModalResolver = null;
          r(true);
        }
      }, { once: true });
    }

    if (typeof modalEl.showModal === 'function') {
      modalEl.showModal();
    } else {
      modalEl.open = true;
    }
  });
}

// ==============================================================================
// 1. THEME SWITCHER (GLITCH-FREE LIGHT & DARK MODE)
// ==============================================================================
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';

  document.documentElement.classList.add('theme-switching');

  const btn = $('#theme-btn');
  if (btn) {
    btn.classList.remove('is-animating');
    void btn.offsetWidth;
    btn.classList.add('is-animating');
  }

  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('hype_theme', next);
  updateThemeIcon();

  showToast(`Switched to ${next === 'dark' ? 'Dark Mode' : 'Light Mode'}`);

  setTimeout(() => {
    document.documentElement.classList.remove('theme-switching');
    if (btn) btn.classList.remove('is-animating');
  }, 500);
}

function updateThemeIcon() {
  const theme = document.documentElement.getAttribute('data-theme') || 'light';
  const icon = $('#theme-icon');
  if (!icon) return;

  if (theme === 'dark') {
    icon.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
  } else {
    icon.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  }
}

// ==============================================================================
// 2. SUPABASE CLIENT INITIALIZATION & LIVE DATA LOADING
// ==============================================================================
let initPromise = null;
let profileWatchChannel = null;
let profileWatchUserId = '';
let lastSessionVerifyTs = 0;
let sessionVerifyInFlight = null;
let revokingInProgress = false;
let lastConnectivityProbeTs = 0;
let connectivityProbeInFlight = null;
let siteSettingsChannel = null;

function subscribeSiteSettingsWatch() {
  if (!state.supabase?.channel || siteSettingsChannel) return;
  try {
    siteSettingsChannel = state.supabase
      .channel('site-settings-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'site_settings' },
        (payload) => {
          if (payload?.new && typeof payload.new === 'object') {
            state.siteSettings = { ...DEFAULT_CONTACT_SETTINGS, ...payload.new };
            writePublicCache();
            updateFooterContact();
            if (location.hash === '#/contact' || (location.hash === '#/portal' && state.portalView === 'admin' && state.adminTab === 'settings')) {
              render();
            }
          }
        }
      )
      .subscribe();
  } catch {
    // Non-critical live footer sync
  }
}

function isBrowserOffline() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return true;
  }
  return Boolean(state.isOffline);
}

function setOfflineState(offline, announce = true) {
  const next = Boolean(offline);
  const changed = state.isOffline !== next;
  state.isOffline = next;
  if (next) {
    state.notifOpen = false;
    if (modalEl?.open) modalEl.close();
  }
  if (changed) {
    if (announce) {
      showToast(next ? 'Internet disconnected. Access paused until reconnected.' : 'Internet connection restored.');
    }
    render();
  }
}

function requireOnlineConnection() {
  if (!isBrowserOffline()) return true;
  setOfflineState(true, false);
  showToast('Internet connection required for this action.');
  render();
  return false;
}

function isNetworkFailureError(err) {
  if (!err) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return true;
  const msg = String(err?.message || err || '').toLowerCase();
  return (
    msg.includes('failed to fetch') ||
    msg.includes('networkerror') ||
    msg.includes('internet_disconnected') ||
    msg.includes('load failed') ||
    msg.includes('network request failed')
  );
}

async function probeInternetConnectivity(force = false) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    setOfflineState(true, !force);
    return false;
  }
  if (typeof fetch !== 'function') {
    return !state.isOffline;
  }
  const now = Date.now();
  if (!force && state.isOffline === false && now - lastConnectivityProbeTs < 4000) {
    return true;
  }
  if (connectivityProbeInFlight) {
    return connectivityProbeInFlight;
  }

  lastConnectivityProbeTs = now;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 3500) : null;
  const pingUrl = state.supabaseUrl && state.supabaseAnonKey
    ? `${state.supabaseUrl.replace(/\/+$/, '')}/auth/v1/settings?ping=${Date.now()}`
    : `/api/config?ping=${Date.now()}`;
  const pingOpts = state.supabaseUrl && state.supabaseAnonKey
    ? { headers: { apikey: state.supabaseAnonKey }, cache: 'no-store', signal: controller?.signal }
    : { cache: 'no-store', signal: controller?.signal };

  connectivityProbeInFlight = (async () => {
    try {
      const res = await fetch(pingUrl, pingOpts);
      if (timer) clearTimeout(timer);
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setOfflineState(true, false);
        return false;
      }
      if (res) {
        if (state.isOffline) setOfflineState(false, true);
        return true;
      }
      return false;
    } catch (err) {
      if (timer) clearTimeout(timer);
      if (force || (err?.name !== 'AbortError' && isNetworkFailureError(err))) {
        setOfflineState(true, true);
        return false;
      }
      return !state.isOffline;
    } finally {
      connectivityProbeInFlight = null;
    }
  })();

  return connectivityProbeInFlight;
}

async function retryOnlineConnection() {
  const btn = $('#offline-retry-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Checking Connection...';
  }
  const online = await probeInternetConnectivity(true);
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Retry Connection';
  }
  if (!online) {
    showToast('Still offline. Please check your Wi-Fi or mobile data.');
    render();
    return;
  }
  if (!state.supabaseConfigured || !state.supabase) {
    await initApp();
  } else {
    await Promise.all([loadPublicData(), loadProtectedData()]);
    if (state.currentUser?.id) {
      await verifySessionActive(true);
      if (state.currentUser?.id) subscribeProfileWatch(state.currentUser.id);
    }
    render();
  }
}

function purgeAuthAndClientStorage() {
  const clearMatching = (store) => {
    if (!store) return;
    try {
      const toRemove = [];
      for (let i = 0; i < store.length; i++) {
        const k = store.key(i);
        if (!k) continue;
        if (
          k.startsWith('sb-') ||
          k.startsWith('supabase.auth') ||
          k.startsWith('hype_draft_') ||
          k.startsWith('hype_seen_notifs_') ||
          k === 'hype_portal_state'
        ) {
          toRemove.push(k);
        }
      }
      for (const k of toRemove) {
        store.removeItem(k);
      }
    } catch {
      // Ignore storage errors in sandboxed/private environments
    }
  };
  clearMatching(typeof localStorage !== 'undefined' ? localStorage : null);
  clearMatching(typeof sessionStorage !== 'undefined' ? sessionStorage : null);
}

function unsubscribeProfileWatch() {
  if (profileWatchChannel && state.supabase?.removeChannel) {
    try {
      state.supabase.removeChannel(profileWatchChannel);
    } catch {
      // Ignore cleanup failures
    }
  }
  profileWatchChannel = null;
  profileWatchUserId = '';
}

async function forceRevokedSignOut(reason = 'Your account has been suspended by an administrator.') {
  if (revokingInProgress) return;
  revokingInProgress = true;
  try {
    unsubscribeProfileWatch();
    state.currentUser = null;
    state.portalView = '';
    state.notifOpen = false;
    state.adminTab = 'briefs';
    state.authTab = 'login';
    state.preselectedService = '';
    state.userBriefs = [];
    state.allBriefs = [];
    state.inquiries = [];
    state.clients = [];
    state.authNotice = reason;

    clearDraftFields(['bf-', 'page-prof-', 'srv-', 'wrk-', 'set-']);
    purgeAuthAndClientStorage();
    if (modalEl?.open) modalEl.close();

    if (state.supabase?.auth?.signOut) {
      try {
        await state.supabase.auth.signOut({ scope: 'local' });
      } catch {
        // Ignore network errors while clearing local session
      }
    }

    if (location.hash !== '#/login') {
      replaceHashSilently('#/login');
    }
    showToast('Account suspended. Signed out of this device.');
    render();
  } finally {
    revokingInProgress = false;
  }
}

function subscribeProfileWatch(userId) {
  if (!state.supabase || !userId || !state.supabase.channel) return;
  if (profileWatchUserId === userId && profileWatchChannel) return;
  unsubscribeProfileWatch();

  profileWatchUserId = userId;
  try {
    profileWatchChannel = state.supabase
      .channel(`profile-watch-${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'profiles', filter: `id=eq.${userId}` },
        async (payload) => {
          if (!state.currentUser || state.currentUser.id !== userId) return;
          if (payload?.eventType === 'DELETE' || payload?.new?.is_active === false) {
            await forceRevokedSignOut('Your account has been suspended by an administrator.');
            return;
          }
          if (payload?.new) {
            const nextRole = payload.new.role || state.currentUser.role;
            const nextSwitch = nextRole === 'admin' && Boolean(payload.new.can_switch_views);
            const changed = nextRole !== state.currentUser.role || nextSwitch !== state.currentUser.canSwitchViews;
            state.currentUser.role = nextRole;
            state.currentUser.canSwitchViews = nextSwitch;
            if (changed) {
              await loadProtectedData();
              render();
            }
          }
        }
      )
      .subscribe();
  } catch (err) {
    debugWarn('Realtime profile watch skipped:', err);
  }
}

async function verifySessionActive(force = false) {
  if (!state.supabaseConfigured || !state.supabase || !state.currentUser?.id || state.authBusy || revokingInProgress) {
    return;
  }
  const now = Date.now();
  if (!force && now - lastSessionVerifyTs < 8000) return;
  if (sessionVerifyInFlight) return sessionVerifyInFlight;

  lastSessionVerifyTs = now;
  const currentId = state.currentUser.id;
  sessionVerifyInFlight = (async () => {
    try {
      const { data, error } = await state.supabase
        .from('profiles')
        .select('id, role, can_switch_views, is_active')
        .eq('id', currentId)
        .maybeSingle();

      if (!error && (!data || data.is_active === false)) {
        await forceRevokedSignOut('Your account has been suspended by an administrator.');
        return;
      }

      if (data && state.currentUser && state.currentUser.id === currentId) {
        const nextRole = data.role || 'user';
        const nextSwitch = nextRole === 'admin' && Boolean(data.can_switch_views);
        if (nextRole !== state.currentUser.role || nextSwitch !== state.currentUser.canSwitchViews) {
          state.currentUser.role = nextRole;
          state.currentUser.canSwitchViews = nextSwitch;
          await loadProtectedData();
          render();
        }
      }
    } catch {
      // Ignore transient offline errors during background verification
    } finally {
      sessionVerifyInFlight = null;
    }
  })();

  return sessionVerifyInFlight;
}

function isRecoveryCallbackUrl() {
  const hash = location.hash || '';
  const search = typeof location.search === 'string' ? location.search : '';
  return (
    hash.includes('type=recovery') ||
    search.includes('recovery=1') ||
    search.includes('type=recovery')
  );
}

function isAuthCallbackUrl() {
  const hash = location.hash || '';
  const search = typeof location.search === 'string' ? location.search : '';
  return (
    hash.includes('access_token=') ||
    hash.includes('refresh_token=') ||
    isRecoveryCallbackUrl() ||
    hash.includes('error_description=') ||
    search.includes('code=') ||
    search.includes('error_description=')
  );
}

function readAuthErrorFromUrl() {
  try {
    const searchParams = new URLSearchParams((typeof location.search === 'string' ? location.search : '').replace(/^\?/, ''));
    const hashParams = new URLSearchParams((location.hash || '').replace(/^#/, ''));
    return searchParams.get('error_description') || hashParams.get('error_description') || '';
  } catch {
    return '';
  }
}

async function fetchSupabaseConfig() {
  if (window.HYPE_CONFIG?.supabaseUrl && window.HYPE_CONFIG?.supabaseAnonKey) {
    return window.HYPE_CONFIG;
  }
  try {
    const res = await fetch('/api/config', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json?.supabaseUrl && json?.supabaseAnonKey && !json.supabaseUrl.includes('your-project-id')) {
        return json;
      }
    }
  } catch (err) {
    debugWarn('Config endpoint unavailable:', err);
  }
  return null;
}

function loadSupabaseSdk() {
  if (window.supabase?.createClient) return Promise.resolve(true);
  if (typeof document === 'undefined' || !document.createElement || !document.head) {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@supabase/supabase-js@2';
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve(Boolean(window.supabase?.createClient));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}

async function ensureSupabaseReady() {
  if (state.supabaseConfigured && state.supabase) return true;
  if (initPromise) {
    try {
      await initPromise;
    } catch {
      // Retry below if needed
    }
  }
  if (!state.supabaseConfigured || !state.supabase) {
    await initApp();
  }
  return Boolean(state.supabaseConfigured && state.supabase);
}

async function syncUserProfile(sessionUser) {
  if (!sessionUser || !state.supabase) {
    state.currentUser = null;
    return;
  }

  let { data: profile, error } = await state.supabase
    .from('profiles')
    .select('id, name, company, business_description, email, role, can_switch_views, is_active')
    .eq('id', sessionUser.id)
    .maybeSingle();

  if (error) {
    debugWarn('Profile fetch error:', error.message);
    const fallback = await state.supabase
      .from('profiles')
      .select('id, name, company, business_description, email, role, can_switch_views')
      .eq('id', sessionUser.id)
      .maybeSingle();
    if (!fallback.error) {
      profile = fallback.data;
    } else {
      const minFallback = await state.supabase
        .from('profiles')
        .select('id, name, company, email, role')
        .eq('id', sessionUser.id)
        .maybeSingle();
      if (!minFallback.error) {
        profile = minFallback.data;
      }
    }
  }

  if ((!error && !profile) || (profile && profile.is_active === false)) {
    await forceRevokedSignOut(
      !profile
        ? 'Your account access was suspended or is no longer active.'
        : 'Your account has been suspended by an administrator.'
    );
    return;
  }

  const meta = sessionUser.user_metadata || {};
  const role = profile?.role || 'user';
  const resolvedEmail = profile?.email || sessionUser.email || '';
  state.currentUser = {
    id: sessionUser.id,
    name: profile?.name || meta.name || meta.full_name || (resolvedEmail || 'user').split('@')[0],
    company: profile?.company || meta.company || '',
    businessDescription: profile?.business_description || meta.business_description || '',
    email: resolvedEmail,
    role,
    canSwitchViews: role === 'admin' && Boolean(profile?.can_switch_views),
    isActive: profile?.is_active !== false
  };
  subscribeProfileWatch(sessionUser.id);
}

function canSwitchViews() {
  return Boolean(state.currentUser?.role === 'admin' && state.currentUser?.canSwitchViews);
}

const PUBLIC_CACHE_KEY = 'hype_public_cache_v1';

function hydratePublicCache() {
  try {
    const raw = localStorage.getItem(PUBLIC_CACHE_KEY);
    if (!raw) return false;
    const cached = JSON.parse(raw);
    if (Array.isArray(cached?.services) && cached.services.length > 0) {
      state.services = cached.services;
    }
    if (Array.isArray(cached?.works)) {
      state.works = cached.works;
    }
    if (cached?.siteSettings && typeof cached.siteSettings === 'object') {
      state.siteSettings = { ...DEFAULT_CONTACT_SETTINGS, ...cached.siteSettings };
    }
    return true;
  } catch {
    return false;
  }
}

function writePublicCache() {
  try {
    localStorage.setItem(PUBLIC_CACHE_KEY, JSON.stringify({
      services: state.services,
      works: state.works,
      siteSettings: state.siteSettings,
      ts: Date.now()
    }));
  } catch {
    // Ignore storage quota errors
  }
}

function refreshOAuthProvidersInBackground() {
  if (!state.supabaseUrl || !state.supabaseAnonKey) return;
  fetch(`${state.supabaseUrl}/auth/v1/settings`, {
    headers: { apikey: state.supabaseAnonKey }
  })
    .then(res => (res.ok ? res.json() : null))
    .then(json => {
      if (json?.external) {
        state.oauthProviders.google = Boolean(json.external.google);
      }
    })
    .catch(() => {
      // Non-critical background check
    });
}

async function loadPublicData() {
  if (!state.supabaseConfigured || !state.supabase) {
    state.services = [...CORE_SERVICES];
    state.works = [];
    state.siteSettings = { ...DEFAULT_CONTACT_SETTINGS };
    return;
  }

  const [srvRes, wrkRes, settingsRes] = await Promise.all([
    state.supabase.from('services').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
    state.supabase.from('works').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
    state.supabase.from('site_settings').select('*').eq('id', 1).maybeSingle()
  ]);

  if (!srvRes.error && Array.isArray(srvRes.data) && srvRes.data.length > 0) {
    state.services = srvRes.data;
  } else {
    state.services = [...CORE_SERVICES];
  }
  if (!wrkRes.error && Array.isArray(wrkRes.data)) {
    state.works = wrkRes.data;
  }
  if (!settingsRes.error && settingsRes.data) {
    state.siteSettings = { ...DEFAULT_CONTACT_SETTINGS, ...settingsRes.data };
  } else {
    state.siteSettings = { ...DEFAULT_CONTACT_SETTINGS };
  }
  writePublicCache();
}

async function loadProtectedData() {
  if (!state.supabaseConfigured || !state.supabase || !state.currentUser) {
    state.userBriefs = [];
    state.allBriefs = [];
    state.inquiries = [];
    state.clients = [];
    return;
  }

  if (state.currentUser.role === 'admin') {
    const [briefsRes, inqRes, clientsRes] = await Promise.all([
      state.supabase.from('briefs').select('*').order('id', { ascending: false }),
      state.supabase.from('contact_messages').select('*').order('id', { ascending: false }),
      state.supabase.from('profiles').select('id, name, company, business_description, email, role, can_switch_views, is_active, created_at').order('created_at', { ascending: false })
    ]);
    if (!briefsRes.error && briefsRes.data) {
      state.allBriefs = briefsRes.data;
      state.userBriefs = briefsRes.data.filter(b => b.user_id === state.currentUser.id);
    }
    if (!inqRes.error && inqRes.data) state.inquiries = inqRes.data;
    if (!clientsRes.error && clientsRes.data) {
      state.clients = clientsRes.data;
    } else if (clientsRes.error) {
      const fallbackClients = await state.supabase
        .from('profiles')
        .select('id, name, company, business_description, email, role, can_switch_views, created_at')
        .order('created_at', { ascending: false });
      if (!fallbackClients.error && fallbackClients.data) {
        state.clients = fallbackClients.data;
      }
    }
  } else {
    const briefsRes = await state.supabase
      .from('briefs')
      .select('*')
      .eq('user_id', state.currentUser.id)
      .order('id', { ascending: false });
    if (!briefsRes.error && briefsRes.data) state.userBriefs = briefsRes.data;
  }
}

async function refreshAllData() {
  await Promise.all([loadPublicData(), loadProtectedData()]);
  render();
}

async function initApp() {
  try {
    restoreSessionNavState();
    hydratePublicCache();
    if (isRecoveryCallbackUrl()) {
      state.passwordRecoveryPending = true;
    }
    const urlAuthErr = readAuthErrorFromUrl();
    if (urlAuthErr) {
      state.authNotice = sanitizeInputText(urlAuthErr, 240);
    }

    const [cfg, sdkReady] = await Promise.all([fetchSupabaseConfig(), loadSupabaseSdk()]);

    const hasKeys = Boolean(
      cfg?.supabaseUrl &&
      cfg?.supabaseAnonKey &&
      !cfg.supabaseUrl.includes('your-project-id') &&
      sdkReady &&
      window.supabase?.createClient
    );

    if (hasKeys) {
      if (!state.supabase) {
        state.supabase = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
        state.supabaseConfigured = true;
        state.supabaseUrl = cfg.supabaseUrl.replace(/\/+$/, '');
        state.supabaseAnonKey = cfg.supabaseAnonKey;

        state.supabase.auth.onAuthStateChange(async (event, session) => {
          if (state.authBusy) return;
          if (event === 'PASSWORD_RECOVERY') {
            state.passwordRecoveryPending = true;
          }
          if (session?.user) {
            clearRateEntry('login');
            const prevUser = state.currentUser;
            const sameUser = Boolean(prevUser && prevUser.id === session.user.id);
            const callbackPending = isAuthCallbackUrl();
            await syncUserProfile(session.user);
            if (!state.currentUser) {
              render();
              return;
            }
            if (state.passwordRecoveryPending) {
              if (typeof window !== 'undefined' && window.history?.replaceState && typeof location.search === 'string' && location.search) {
                window.history.replaceState(null, '', '/#/reset-password');
              }
              replaceHashSilently('#/reset-password');
              render();
              return;
            }
            const permissionsChanged = !prevUser ||
              prevUser.role !== state.currentUser.role ||
              prevUser.canSwitchViews !== state.currentUser.canSwitchViews;

            // Avoid resetting active form fields when browser tab regains focus & refreshes token
            if (sameUser && !permissionsChanged && !callbackPending && location.hash !== '#/login') {
              return;
            }

            await loadProtectedData();
            if (event === 'SIGNED_IN' && (!location.hash || location.hash === '#/login' || callbackPending)) {
              state.portalView = state.currentUser.role === 'admin' ? 'admin' : 'user';
              saveSessionNavState();
              replaceHashSilently('#/portal');
            }
          } else {
            unsubscribeProfileWatch();
            if (!state.currentUser && location.hash !== '#/portal') {
              return;
            }
            state.currentUser = null;
            state.portalView = '';
            state.notifOpen = false;
            state.userBriefs = [];
            state.allBriefs = [];
            state.inquiries = [];
            state.clients = [];
          }
          render();
        });
      }

      refreshOAuthProvidersInBackground();
      subscribeSiteSettingsWatch();

      const sessionTask = (async () => {
        const { data: sessionData } = await state.supabase.auth.getSession();
        let activeUser = sessionData?.session?.user || null;
        if (!activeUser && isAuthCallbackUrl()) {
          // Allow Supabase URL token/PKCE listener a moment to finalize session exchange
          await new Promise(r => setTimeout(r, 350));
          const retrySession = await state.supabase.auth.getSession();
          activeUser = retrySession?.data?.session?.user || null;
        }
        if (activeUser) {
          await syncUserProfile(activeUser);
          if (state.currentUser && (state.passwordRecoveryPending || isRecoveryCallbackUrl())) {
            state.passwordRecoveryPending = true;
            if (typeof window !== 'undefined' && window.history?.replaceState && typeof location.search === 'string' && location.search) {
              window.history.replaceState(null, '', '/#/reset-password');
            }
            replaceHashSilently('#/reset-password');
          } else if (state.currentUser && isAuthCallbackUrl()) {
            state.portalView = state.currentUser.role === 'admin' ? 'admin' : 'user';
            replaceHashSilently('#/portal');
          }
          if (state.currentUser && !state.passwordRecoveryPending) {
            await loadProtectedData();
          }
        } else if (urlAuthErr) {
          replaceHashSilently('#/login');
        }
        state.authInitializing = false;
      })();

      await Promise.all([loadPublicData(), sessionTask]);
    }
  } catch (err) {
    debugWarn('App initialization notice:', err);
  } finally {
    state.authInitializing = false;
    state.loadingData = false;
    render();
  }
}

// ==============================================================================
// 3. HELPERS FOR PRICING & ROUTE PARAMS
// ==============================================================================
function getHashInfo() {
  const hash = location.hash || '';
  if (!hash || hash === '#' || hash === '#/') {
    return { route: 'home', params: new URLSearchParams() };
  }
  const stripped = hash.startsWith('#/') ? hash.slice(2) : hash.slice(1);
  const [route, queryStr] = stripped.split('?');
  const params = new URLSearchParams(queryStr || '');
  return { route: route || 'home', params };
}

function formatServiceAmount(symbol, rawAmount) {
  const cleanSymbol = symbol === '$' ? '$' : '₹';
  const suffix = cleanSymbol === '$' ? '/usd' : '/rupees';
  const stripped = String(rawAmount || '')
    .trim()
    .replace(/^[₹$]\s*/, '')
    .replace(/\/(rupees|usd|inr|month|project)\s*$/i, '')
    .trim();

  if (!stripped) return '';
  const compactNum = stripped.replace(/,/g, '');
  let displayNum = stripped;
  if (/^\d+(\.\d+)?$/.test(compactNum)) {
    const parsed = Number(compactNum);
    if (Number.isFinite(parsed)) {
      displayNum = parsed.toLocaleString(cleanSymbol === '$' ? 'en-US' : 'en-IN');
    }
  }
  return `${cleanSymbol}${displayNum}${suffix}`;
}

function parseServiceAmount(service) {
  const inr = String(service?.price_inr || '').trim();
  const usd = String(service?.price_usd || '').trim();
  const useUsd = (!inr && Boolean(usd)) || inr.startsWith('$') || /\/usd$/i.test(inr) || (/\/usd$/i.test(usd) && !inr);
  const symbol = useUsd ? '$' : '₹';
  const sourceText = useUsd ? (usd || inr) : (inr || usd);
  const amount = sourceText
    .replace(/^[₹$]\s*/, '')
    .replace(/\/(rupees|usd|inr|month|project)\s*$/i, '')
    .trim();
  return { symbol, amount };
}

const SERVICE_DURATIONS = ['Weekly', 'Monthly', 'Yearly', 'By Project'];

function normalizeServiceDuration(raw) {
  const val = String(raw || '').trim().toLowerCase();
  if (val.includes('week')) return 'Weekly';
  if (val.includes('year') || val.includes('annual')) return 'Yearly';
  if (val.includes('project')) return 'By Project';
  return 'Monthly';
}

function formatServiceDuration(rawCount, rawUnit) {
  const count = Math.max(1, Math.min(100, parseInt(rawCount, 10) || 1));
  const unit = normalizeServiceDuration(rawUnit);
  if (unit === 'Weekly') return count === 1 ? '1 Week' : `${count} Weeks`;
  if (unit === 'Monthly') return count === 1 ? '1 Month' : `${count} Months`;
  if (unit === 'Yearly') return count === 1 ? '1 Year' : `${count} Years`;
  return count === 1 ? 'By Project' : `${count} Projects`;
}

function parseServiceDuration(raw) {
  const text = String(raw || '').trim();
  const match = text.match(/(\d+)/);
  const count = match ? Math.max(1, Math.min(100, parseInt(match[1], 10) || 1)) : 1;
  return { count, unit: normalizeServiceDuration(text) };
}

function getServiceDisplayPrice(service) {
  if (!service) return '';
  const inr = String(service.price_inr || '').trim();
  const usd = String(service.price_usd || '').trim();
  if (inr && usd && inr !== usd && !usd.toLowerCase().includes('custom')) {
    return `${inr} / ${usd}`;
  }
  return inr || usd;
}

function hasUsdPricing() {
  return state.services.some(s => {
    const inr = String(s.price_inr || '').trim();
    const usd = String(s.price_usd || '').trim();
    return Boolean(inr) && Boolean(usd) && usd !== inr && !usd.toLowerCase().includes('custom');
  });
}

function renderPriceHtml(service) {
  const inr = escapeHtml(String(service?.price_inr || '').trim());
  const usd = escapeHtml(String(service?.price_usd || '').trim());
  const singlePrice = inr || usd;
  const showDual = Boolean(inr) && Boolean(usd) && usd !== inr && !usd.toLowerCase().includes('custom');

  if (!showDual) {
    return `<div class="price-row"><span class="price-inr" style="font-size:30px;">${singlePrice}</span></div>`;
  }
  if (state.currencyMode === 'inr') {
    return `<div class="price-row"><span class="price-inr">${inr}</span><span class="price-usd">INR</span></div>`;
  }
  if (state.currencyMode === 'usd') {
    return `<div class="price-row"><span class="price-inr">${usd}</span><span class="price-usd">USD</span></div>`;
  }
  return `
    <div class="price-row">
      <span class="price-inr">${inr}</span>
      <span class="price-usd">/ ${usd}</span>
    </div>
  `;
}

function getServiceBudgetLabel(service) {
  return getServiceDisplayPrice(service);
}

function getShowcaseUspGraphic(idx) {
  if (idx === 0) {
    return `
      <svg viewBox="0 0 68 36" width="64" height="34" aria-hidden="true">
        <circle cx="18" cy="18" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/>
        <line x1="27.5" y1="18" x2="41.5" y2="18" stroke="#FF3B30" stroke-width="2.4" stroke-dasharray="4 4"/>
        <circle class="g-node-r" cx="50" cy="18" r="8.5" fill="#FF3B30"/>
      </svg>
    `;
  }
  if (idx === 1) {
    return `
      <svg viewBox="0 0 84 36" width="78" height="34" aria-hidden="true">
        <line x1="10" y1="18" x2="72" y2="18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity="0.28"/>
        <circle cx="12" cy="18" r="3.8" fill="currentColor" opacity="0.5"/>
        <circle cx="70" cy="18" r="3.8" fill="#FF3B30" opacity="0.35"/>
        <circle class="g-sprint-dot" cx="12" cy="18" r="5.5" fill="#FF3B30"/>
      </svg>
    `;
  }
  if (idx === 2) {
    return `<span class="g-curr-pill">&#8377; INR &harr; $ USD</span>`;
  }
  return `
    <svg viewBox="0 0 74 36" width="70" height="34" aria-hidden="true">
      <rect x="6" y="6" width="62" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6"/>
      <circle cx="17" cy="18" r="3.5" fill="#22C55E"/>
      <line x1="26" y1="15" x2="56" y2="15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="26" y1="21" x2="44" y2="21" stroke="#FF3B30" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `;
}

function getShowcaseFaqIcon(idx) {
  const icons = [
    '<polygon points="4,3 16,10 10,12 8,17" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linejoin="round"/>',
    '<circle cx="10" cy="10" r="7" fill="none" stroke="var(--red)" stroke-width="1.8"/><circle cx="10" cy="10" r="2.5" fill="var(--red)"/>',
    '<circle cx="10" cy="10" r="7" fill="none" stroke="var(--red)" stroke-width="1.8"/><ellipse cx="10" cy="10" rx="3" ry="7" fill="none" stroke="var(--red)" stroke-width="1.4"/><line x1="3" y1="10" x2="17" y2="10" stroke="var(--red)" stroke-width="1.4"/>',
    '<line x1="4" y1="7" x2="16" y2="7" stroke="var(--red)" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="7" r="2" fill="var(--card-bg)" stroke="var(--red)" stroke-width="1.8"/><line x1="4" y1="13" x2="16" y2="13" stroke="var(--red)" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="13" r="2" fill="var(--card-bg)" stroke="var(--red)" stroke-width="1.8"/>',
    '<path d="M16 10a6 6 0 1 1-1.7-4.2" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linecap="round"/><polyline points="16,3.5 16,7 12.5,7" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    '<rect x="3" y="4" width="14" height="12" rx="2.5" fill="none" stroke="var(--red)" stroke-width="1.8"/><line x1="3" y1="8.5" x2="17" y2="8.5" stroke="var(--red)" stroke-width="1.5"/><circle cx="7" cy="12" r="1.4" fill="var(--red)"/>'
  ];
  return `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">${icons[idx % icons.length]}</svg>`;
}

function getServiceCardGraphic(title) {
  const key = String(title || '').toLowerCase();
  if (key.includes('growth suite') || key.includes('all-in-one') || key.includes('complete')) {
    return `
      <svg viewBox="0 0 64 34" width="60" height="32" aria-hidden="true">
        <g class="g-rocket-group">
          <path d="M24 25 L40 9 L45 14 L29 30 Z" fill="#FF3B30" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="48" cy="9" r="2.2" fill="#FF3B30"/>
          <line x1="14" y1="26" x2="21" y2="19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }
  if (key.includes('content') || key.includes('reel') || key.includes('video')) {
    return `
      <svg viewBox="0 0 64 34" width="60" height="32" aria-hidden="true">
        <rect x="14" y="5" width="36" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>
        <polygon class="g-play-tri" points="28,11 40,17 28,23" fill="#FF3B30"/>
      </svg>
    `;
  }
  if (key.includes('creative') || key.includes('design')) {
    return `
      <svg viewBox="0 0 64 34" width="60" height="32" aria-hidden="true">
        <rect class="g-stack-back" x="12" y="8" width="24" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.5"/>
        <rect class="g-stack-front" x="28" y="6" width="26" height="20" rx="4" fill="#FF3B30" stroke="#0E0A09" stroke-width="1.6"/>
        <line x1="34" y1="14" x2="48" y2="14" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
        <line x1="34" y1="19" x2="43" y2="19" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
      </svg>
    `;
  }
  if (key.includes('paid') || key.includes('ads') || key.includes('meta') || key.includes('google')) {
    return `
      <svg viewBox="0 0 64 34" width="60" height="32" aria-hidden="true">
        <circle cx="32" cy="17" r="12" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.65"/>
        <circle cx="32" cy="17" r="7" fill="none" stroke="#FF3B30" stroke-width="1.8"/>
        <circle class="g-target-core" cx="32" cy="17" r="3" fill="#FF3B30"/>
      </svg>
    `;
  }
  if (key.includes('brand') || key.includes('identity')) {
    return `
      <svg viewBox="0 0 64 34" width="60" height="32" aria-hidden="true">
        <g class="star-spin" style="transform-origin:32px 17px;">
          <path d="M32 4V30M20.7 10.5L43.3 23.5M43.3 10.5L20.7 23.5" stroke="#FF3B30" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }
  if (key.includes('seo') || key.includes('strategy')) {
    return `
      <svg viewBox="0 0 64 34" width="60" height="32" aria-hidden="true">
        <polyline class="g-chart" points="12,26 25,18 35,21 50,8" fill="none" stroke="#FF3B30" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="50" cy="8" r="3.5" fill="#FF3B30"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 64 34" width="60" height="32" aria-hidden="true">
      <circle cx="18" cy="17" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="25" y1="17" x2="39" y2="17" stroke="#FF3B30" stroke-width="2" stroke-dasharray="3 3"/>
      <circle class="g-node-r" cx="46" cy="17" r="6" fill="#FF3B30"/>
    </svg>
  `;
}

function getInfoBadgeSvg(kind) {
  const map = {
    pin: '<path d="M10 2.5C7 2.5 4.8 4.7 4.8 7.6C4.8 11.6 10 17.5 10 17.5C10 17.5 15.2 11.6 15.2 7.6C15.2 4.7 13 2.5 10 2.5Z" fill="none" stroke="var(--red)" stroke-width="1.8"/><circle cx="10" cy="7.6" r="1.8" fill="var(--red)"/>',
    mail: '<rect x="3" y="4.5" width="14" height="11" rx="2" fill="none" stroke="var(--red)" stroke-width="1.8"/><polyline points="3.5,5.5 10,11 16.5,5.5" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linejoin="round"/>',
    phone: '<path d="M5.5 3.5h3l1.3 3.4-1.8 1.4a9.2 9.2 0 0 0 3.7 3.7l1.4-1.8 3.4 1.3v3a1.5 1.5 0 0 1-1.6 1.5C8.5 15.6 4.4 11.5 4 5.1A1.5 1.5 0 0 1 5.5 3.5Z" fill="none" stroke="var(--red)" stroke-width="1.7" stroke-linejoin="round"/>',
    clock: '<circle cx="10" cy="10" r="7" fill="none" stroke="var(--red)" stroke-width="1.8"/><polyline points="10,6 10,10 13,12" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linecap="round"/>',
    share: '<circle cx="14.5" cy="5.5" r="2.2" fill="none" stroke="var(--red)" stroke-width="1.7"/><circle cx="5.5" cy="10" r="2.2" fill="none" stroke="var(--red)" stroke-width="1.7"/><circle cx="14.5" cy="14.5" r="2.2" fill="none" stroke="var(--red)" stroke-width="1.7"/><line x1="7.5" y1="9" x2="12.5" y2="6.5" stroke="var(--red)" stroke-width="1.6"/><line x1="7.5" y1="11" x2="12.5" y2="13.5" stroke="var(--red)" stroke-width="1.6"/>',
    step1: '<circle cx="10" cy="10" r="6.5" fill="none" stroke="var(--red)" stroke-width="1.8"/><circle cx="10" cy="10" r="2" fill="var(--red)"/>',
    step2: '<rect x="4" y="4" width="12" height="12" rx="2.5" fill="none" stroke="var(--red)" stroke-width="1.8"/><polyline points="7,10 9.2,12.2 13.2,8" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    step3: '<polyline points="4,14 8.2,10 11,12 16,6" fill="none" stroke="var(--red)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  return `<span class="faq-icon-badge"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">${map[kind] || map.step1}</svg></span>`;
}

function renderPageTitleRow(headingHtml) {
  return `
    <div class="page-title-row">
      <span class="page-title-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" class="star-spin">
          <path d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17" stroke="#FF3B30" stroke-width="2.8" stroke-linecap="round"/>
        </svg>
      </span>
      <h1 style="margin:0;">${headingHtml}</h1>
    </div>
  `;
}

// ==============================================================================
// 4. VIEWS (HOME, SERVICES, CONTACT, LOGIN, USER PANEL, ADMIN PANEL)
// ==============================================================================
const Views = {
  home: () => `
    <!-- High-Impact Editorial Hero -->
    <section class="hero" id="hero-showcase">
      <div class="hero-grid-bg" id="hero-grid" aria-hidden="true"></div>
      <svg class="hero-bg-mark" viewBox="0 0 180 180" aria-hidden="true">
        <circle cx="90" cy="90" r="70" fill="none" stroke="#0E0A09" stroke-width="2" stroke-dasharray="8 8"/>
        <path d="M90 36 L98 78 L140 86 L98 94 L90 136 L82 94 L40 86 L82 78 Z" fill="none" stroke="#0E0A09" stroke-width="2.5"/>
      </svg>

      <div class="wrap hero-in">
        <div>
          <span class="hero-pill">
            <svg viewBox="0 0 24 24" width="14" height="14" class="star-spin" aria-hidden="true">
              <path d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17" stroke="#FF3B30" stroke-width="3" stroke-linecap="round"/>
            </svg>
            Surat (HQ), Gujarat &middot; Global Reach &middot; Digital Growth Studio
          </span>
          <h1 class="tilt">Marketing People Talk About.</h1>
          <p class="lead">
            The Hype Social is a creative and performance marketing agency based in Surat, Gujarat. We build high-impact campaigns, brand identities, and digital launches for growing Indian and global brands.
          </p>

          <div class="cap-strip">
            <button type="button" class="cap-tag" data-cap="Reels &amp; short-form hooks engineered for saves and reach.">
              <svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true"><rect x="2" y="3" width="14" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><polygon points="7.5,6.5 12,9 7.5,11.5" fill="currentColor"/></svg>
              Reels
            </button>
            <button type="button" class="cap-tag" data-cap="Meta Ads campaigns tuned for leads, traffic, and ROAS.">
              <svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true"><circle cx="9" cy="9" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="9" r="2.2" fill="currentColor"/></svg>
              Meta Ads
            </button>
            <button type="button" class="cap-tag" data-cap="Distinct brand identities, palettes, and campaign visuals.">
              <svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true"><path d="M9 2V16M3 5.5L15 12.5M15 5.5L3 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              Branding
            </button>
            <button type="button" class="cap-tag" data-cap="Search optimization and full-funnel growth strategy.">
              <svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true"><polyline points="2,13 7,8 10.5,11 16,4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              SEO Growth
            </button>
          </div>
          <div class="cap-readout" id="cap-readout">Tap any discipline above to preview our core focus.</div>

          <div style="display:flex; gap:14px; margin-top:22px; flex-wrap:wrap;">
            <a class="btn w" href="#/services">Explore Services &amp; Pricing</a>
            <a class="btn" href="#/contact">Start a Project &rarr;</a>
          </div>
        </div>

        <!-- Glass Hero Card -->
        <div class="hero-glass-card" id="hero-logo-card" title="Click to align card">
          <div style="background:#FFFFFF; border-radius:8px; padding:22px 18px; box-shadow:0 4px 16px rgba(0,0,0,0.06);">
            <img src="images/logo-cropped.png" alt="The Hype Social — Digital Marketing Agency" width="230" height="115" decoding="async" style="max-height:115px; width:auto; max-width:100%; display:block; margin:0 auto; object-fit:contain;">
          </div>
          <div class="hubs-tag">
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6C3.5 9.5 8 14.5 8 14.5C8 14.5 12.5 9.5 12.5 6C12.5 3.5 10.5 1.5 8 1.5Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="6" r="1.5" fill="currentColor"/></svg>
            Surat, Gujarat
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works (3 Steps) -->
    <section>
      <div class="wrap">
        <h2>How We Work</h2>
        <div class="three-col">
          <div class="card step-card showcase-interactive">
            <div class="gfx-box">
              <span class="headline" style="font-size:34px; color:var(--red); line-height:1;">01</span>
              <svg viewBox="0 0 88 52" width="84" height="48" aria-hidden="true">
                <rect class="g-stack-back" x="12" y="12" width="38" height="28" rx="5" fill="none" stroke="currentColor" stroke-width="2" opacity="0.45"/>
                <rect class="g-stack-front" x="34" y="8" width="42" height="32" rx="6" fill="#FF3B30" stroke="#0E0A09" stroke-width="2"/>
                <line x1="42" y1="20" x2="66" y2="20" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="42" y1="27" x2="58" y2="27" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>
              </svg>
            </div>
            <h3>Pick A Service</h3>
            <p>Explore our agency services and transparent monthly and project packages tailored to your stage of growth.</p>
          </div>
          <div class="card step-card showcase-interactive">
            <div class="gfx-box">
              <span class="headline" style="font-size:34px; color:var(--red); line-height:1;">02</span>
              <svg viewBox="0 0 88 52" width="84" height="48" aria-hidden="true">
                <rect x="20" y="7" width="48" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="30" y1="18" x2="58" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.48"/>
                <line x1="38" y1="28" x2="58" y2="28" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.48"/>
                <line x1="38" y1="36" x2="54" y2="36" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.48"/>
                <polyline class="g-check" points="28,27 31,30 35,24" fill="none" stroke="#FF3B30" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                <polyline class="g-check" points="28,35 31,38 35,32" fill="none" stroke="#FF3B30" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h3>Share Your Brief</h3>
            <p>Send a quick inquiry or sign into your client portal to share campaign goals, timelines, and deliverables with our team.</p>
          </div>
          <div class="card step-card showcase-interactive">
            <div class="gfx-box">
              <span class="headline" style="font-size:34px; color:var(--red); line-height:1;">03</span>
              <svg viewBox="0 0 88 52" width="84" height="48" aria-hidden="true">
                <line x1="12" y1="42" x2="76" y2="42" stroke="currentColor" stroke-width="1.6" opacity="0.28"/>
                <polyline class="g-chart" points="14,38 34,28 50,31 72,11" fill="none" stroke="#FF3B30" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="72" cy="11" r="4.5" fill="#FF3B30"/>
              </svg>
            </div>
            <h3>Launch &amp; Track</h3>
            <p>Collaborate with our creative directors, review campaign milestones, and track approvals directly from your dashboard.</p>
          </div>
        </div>
      </div>
    </section>

    ${state.works.length ? `
      <!-- Live Case Studies Showcase (Only renders real published records) -->
      <section style="border-top:1px solid var(--line);">
        <div class="wrap">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:28px; flex-wrap:wrap; gap:12px;">
            <div>
              <h2 style="margin:0;">Featured Campaigns</h2>
              <p style="margin:0; opacity:0.8;">Selected brand launches, growth sprints, and creative work by our team.</p>
            </div>
            <a class="btn sm w" href="#/services">All Services &rarr;</a>
          </div>

          <div class="grid">
            ${state.works.map((w, idx) => `
              <div class="card">
                <div class="art" style="background:linear-gradient(135deg, ${CO[idx % 4][0]}, ${CO[idx % 4][1]})">
                  <span class="region-pill">${escapeHtml(w.region || 'India')}</span>
                  <b>${escapeHtml((w.title || 'H')[0])}</b>
                  <i></i>
                </div>
                <div class="cb">
                  <small>${escapeHtml(w.category)} &middot; ${escapeHtml(w.year)}</small>
                  <h3>${escapeHtml(w.title)}</h3>
                  <p style="font-size:13px; opacity:0.8; margin-bottom:8px;"><b>Client:</b> ${escapeHtml(w.client)}</p>
                  <p style="font-size:14px; opacity:0.9;">${escapeHtml(w.description)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    ` : ''}

    <!-- Why The Hype Social (Authentic Startup Strengths) -->
    <section style="background:var(--spec-bg); border-top:1px solid var(--line); border-bottom:1px solid var(--line);">
      <div class="wrap">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:28px; flex-wrap:wrap; gap:12px;">
          <div>
            <h2 style="margin:0;">Why The Hype Social</h2>
            <p style="margin:0; opacity:0.8;">Built as a nimble creative and growth partner—no agency bloat, just focused execution.</p>
          </div>
          <a class="btn sm w" href="#/about">About &amp; FAQ &rarr;</a>
        </div>
        <div class="four-col">
          ${AGENCY_USPS.map((u, idx) => `
            <div class="card usp-card showcase-interactive" ${idx === 2 ? 'data-curr-card="true"' : ''}>
              <div class="gfx-box" style="height:52px;">
                <span class="usp-label" style="margin:0;">${escapeHtml(u.tag)}</span>
                ${getShowcaseUspGraphic(idx)}
              </div>
              <h3>${escapeHtml(u.title)}</h3>
              <p style="font-size:14px; opacity:0.88; margin:0;">${escapeHtml(u.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Quick FAQ Preview -->
    <section>
      <div class="wrap">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:24px; flex-wrap:wrap; gap:12px;">
          <div>
            <h2 style="margin:0;">Common Questions</h2>
            <p style="margin:0; opacity:0.8;">Clear answers on pricing, timelines, and how we collaborate.</p>
          </div>
          <a class="btn sm w" href="#/about">All FAQs &rarr;</a>
        </div>
        <div class="faq-list">
          ${AGENCY_FAQS.slice(0, 4).map((f, idx) => `
            <details class="faq-item">
              <summary>
                <span class="faq-q-wrap">
                  <span class="faq-icon-badge">${getShowcaseFaqIcon(idx)}</span>
                  <span>${escapeHtml(f.q)}</span>
                </span>
              </summary>
              <div class="faq-body">${escapeHtml(f.a)}</div>
            </details>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Ready to Launch CTA -->
    <section style="padding-top:16px;">
      <div class="wrap">
        <div class="cta-banner">
          <div class="cta-brand-wrap">
            <svg viewBox="0 0 48 48" width="44" height="44" class="star-spin" style="flex-shrink:0;" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.5"/>
              <path d="M24 11V37M12.7 17.5L35.3 30.5M35.3 17.5L12.7 30.5" stroke="#FF3B30" stroke-width="3.2" stroke-linecap="round"/>
            </svg>
            <div>
              <h2>Ready To Launch Your Next Campaign?</h2>
              <p style="margin-top:8px; opacity:0.85;">Tell us about your brand and goals. Our Surat &amp; global team replies within 24 hours.</p>
            </div>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <a class="btn c" href="#/contact">Contact Us &rarr;</a>
            <a class="btn w" href="#/services">View Services</a>
          </div>
        </div>
      </div>
    </section>
  `,

  about: () => `
    <section>
      <div class="wrap">
        <div style="margin-bottom:34px;">
          ${renderPageTitleRow('About The Hype Social')}
          <p class="lead" style="margin-top:12px;">A Surat-based creative &amp; performance marketing studio built for ambitious Indian and global brands.</p>
        </div>

        <div class="two-col" style="margin-bottom:48px;">
          <div class="glass-panel accent-left">
            <h2>Our Mission</h2>
            <p style="margin-top:10px; opacity:0.9;">
              We started The Hype Social with a simple goal: give emerging and growing brands senior-level creative direction, high-converting ad campaigns, and transparent pricing—without bloated agency retainers.
            </p>
            <p style="margin:0; opacity:0.85;">
              From brand identity and launch films to Meta, Google, and quick-commerce performance sprints, we keep every deliverable clear and measurable inside your Client Dashboard.
            </p>
          </div>

          <div class="glass-panel">
            <h2>How Onboarding Works</h2>
            <div class="contact-info-list" style="margin-top:14px;">
              <div class="contact-info-card showcase-interactive">
                <div class="info-gfx-row">
                  ${getInfoBadgeSvg('step1')}
                  <div>
                    <small>Step 1 &middot; Discovery</small>
                    <div>Share your project inquiry on the Contact page or submit a brief inside your Client Account.</div>
                  </div>
                </div>
              </div>
              <div class="contact-info-card showcase-interactive">
                <div class="info-gfx-row">
                  ${getInfoBadgeSvg('step2')}
                  <div>
                    <small>Step 2 &middot; Scope &amp; Kickoff</small>
                    <div>We align on deliverables, sprint duration (2&ndash;6 weeks), and INR/USD budget before production begins.</div>
                  </div>
                </div>
              </div>
              <div class="contact-info-card showcase-interactive">
                <div class="info-gfx-row">
                  ${getInfoBadgeSvg('step3')}
                  <div>
                    <small>Step 3 &middot; Production &amp; Launch</small>
                    <div>Track milestones, creative feedback, and approval status in real time until launch.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h2 style="margin-bottom:20px;">Why Brands Work With Us</h2>
        <div class="four-col" style="margin-bottom:56px;">
          ${AGENCY_USPS.map((u, idx) => `
            <div class="card usp-card showcase-interactive" ${idx === 2 ? 'data-curr-card="true"' : ''}>
              <div class="gfx-box" style="height:52px;">
                <span class="usp-label" style="margin:0;">${escapeHtml(u.tag)}</span>
                ${getShowcaseUspGraphic(idx)}
              </div>
              <h3>${escapeHtml(u.title)}</h3>
              <p style="font-size:14px; opacity:0.88; margin:0;">${escapeHtml(u.desc)}</p>
            </div>
          `).join('')}
        </div>

        <div style="margin-bottom:24px;">
          <h2 style="margin-bottom:8px;">Frequently Asked Questions</h2>
          <p style="margin:0; opacity:0.8;">Everything you need to know before starting a sprint with us.</p>
        </div>
        <div class="faq-list" style="margin-bottom:48px;">
          ${AGENCY_FAQS.map((f, idx) => `
            <details class="faq-item">
              <summary>
                <span class="faq-q-wrap">
                  <span class="faq-icon-badge">${getShowcaseFaqIcon(idx)}</span>
                  <span>${escapeHtml(f.q)}</span>
                </span>
              </summary>
              <div class="faq-body">${escapeHtml(f.a)}</div>
            </details>
          `).join('')}
        </div>

        <div class="cta-banner">
          <div class="cta-brand-wrap">
            <svg viewBox="0 0 48 48" width="44" height="44" class="star-spin" style="flex-shrink:0;" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.5"/>
              <path d="M24 11V37M12.7 17.5L35.3 30.5M35.3 17.5L12.7 30.5" stroke="#FF3B30" stroke-width="3.2" stroke-linecap="round"/>
            </svg>
            <div>
              <h2>Have A Question Not Listed Here?</h2>
              <p style="margin-top:8px; opacity:0.85;">Send us a message and our Surat studio team will reply within one business day.</p>
            </div>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <a class="btn c" href="#/contact">Ask Us Directly &rarr;</a>
            <a class="btn w" href="#/services">Explore Services</a>
          </div>
        </div>
      </div>
    </section>
  `,

  services: () => `
    <section>
      <div class="wrap">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:18px; margin-bottom:34px;">
          <div>
            ${renderPageTitleRow('Services &amp; Pricing')}
            <p class="lead" style="margin-top:12px;">Focused creative and performance marketing packages for Indian and global brands.</p>
          </div>

          ${hasUsdPricing() ? `
            <div class="currency-switch" role="group" aria-label="Currency display">
              <button class="currency-btn ${state.currencyMode === 'both' ? 'active' : ''}" onclick="setCurrencyMode('both')">INR + USD</button>
              <button class="currency-btn ${state.currencyMode === 'inr' ? 'active' : ''}" onclick="setCurrencyMode('inr')">INR (&#8377;)</button>
              <button class="currency-btn ${state.currencyMode === 'usd' ? 'active' : ''}" onclick="setCurrencyMode('usd')">USD ($)</button>
            </div>
          ` : ''}
        </div>

        ${state.loadingData ? `
          <div class="glass-panel" style="text-align:center; padding:40px;">
            <p style="margin:0;">Loading live service packages...</p>
          </div>
        ` : state.services.length ? `
          <div class="grid">
            ${state.services.map(s => {
              const features = Array.isArray(s.features) ? s.features : [];
              const targetHref = state.currentUser ? '#/portal' : '#/login';
              return `
                <div class="card service-card showcase-interactive">
                  <div>
                    <div class="gfx-box service-gfx">
                      <span class="tag" style="margin:0;">Duration: ${escapeHtml(s.duration)}</span>
                      ${getServiceCardGraphic(s.title)}
                    </div>
                    ${s.is_featured && String(s.price_inr || '').includes('15,000') ? '<div style="margin-bottom:8px;"><span class="tag" style="background:var(--red); color:#FFFFFF; border-color:var(--red);">All-In-One Plan</span></div>' : ''}
                    <h3 style="margin-top:4px;">${escapeHtml(s.title)}</h3>
                    ${renderPriceHtml(s)}
                    <p style="font-size:14px; opacity:0.85;">${escapeHtml(s.description)}</p>
                    ${features.length ? `
                      <ul class="service-features">
                        ${features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                      </ul>
                    ` : ''}
                  </div>
                  <div class="service-actions">
                    <a class="btn sm c" href="${targetHref}" data-service-title="${escapeHtml(s.title)}" data-service-budget="${escapeHtml(getServiceBudgetLabel(s))}" onclick="selectServiceFromButton(this)">
                      Start This Project &rarr;
                    </a>
                    <a class="btn sm w" href="#/contact?service=${encodeURIComponent(s.title)}">
                      Custom Quote
                    </a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="glass-panel" style="max-width:720px;">
            <h3>Custom Brand &amp; Performance Retainers</h3>
            <p style="opacity:0.88;">
              Every brand has different launch goals, channels, and timelines. Request a tailored proposal and our team will send a scoped package with transparent INR or USD pricing.
            </p>
            <div style="display:flex; gap:12px; margin-top:18px; flex-wrap:wrap;">
              <a class="btn c" href="#/contact">Request A Custom Proposal &rarr;</a>
              ${state.currentUser?.role === 'admin' ? '<button type="button" class="btn w" onclick="navigatePortal(\'admin\')">Manage Services in Admin Panel</button>' : ''}
            </div>
          </div>
        `}
      </div>
    </section>
  `,

  contact: (params) => {
    const preService = params?.get('service') || state.preselectedService || '';
    const cfg = state.siteSettings || DEFAULT_CONTACT_SETTINGS;
    return `
      <section>
        <div class="wrap">
          <div style="margin-bottom:34px;">
            ${renderPageTitleRow('Contact &amp; Project Inquiry')}
            <p class="lead" style="margin-top:12px;">Have a product launch, retainer, or custom campaign in mind? Reach out to our team directly.</p>
          </div>

          <div class="two-col">
            <!-- Left Studio Details Panel -->
            <div class="glass-panel accent-left">
              <h2>Get In Touch</h2>
              <p style="margin-top:8px; opacity:0.9;">
                Share your campaign timeline and requirements. We review every inquiry and respond within one business day.
              </p>

              <div class="contact-info-list">
                <div class="contact-info-card showcase-interactive">
                  <div class="info-gfx-row">
                    ${getInfoBadgeSvg('pin')}
                    <div>
                      <small>Studio Headquarters</small>
                      <div>${escapeHtml(cfg.contact_address)}</div>
                    </div>
                  </div>
                </div>
                <div class="contact-info-card showcase-interactive">
                  <div class="info-gfx-row">
                    ${getInfoBadgeSvg('mail')}
                    <div>
                      <small>Direct Email</small>
                      <a href="mailto:${escapeHtml(cfg.contact_email)}" style="color:var(--text); font-weight:700; text-decoration:none;">${escapeHtml(cfg.contact_email)}</a>
                    </div>
                  </div>
                </div>
                <div class="contact-info-card showcase-interactive">
                  <div class="info-gfx-row">
                    ${getInfoBadgeSvg('phone')}
                    <div>
                      <small>Phone / WhatsApp</small>
                      <a href="${escapeHtml(formatTelHref(cfg.contact_phone))}" style="color:var(--text); font-weight:700; text-decoration:none;">${escapeHtml(cfg.contact_phone)}</a>
                    </div>
                  </div>
                </div>
                <div class="contact-info-card showcase-interactive">
                  <div class="info-gfx-row">
                    ${getInfoBadgeSvg('clock')}
                    <div>
                      <small>Studio Hours</small>
                      <div>${escapeHtml(cfg.contact_hours)}</div>
                    </div>
                  </div>
                </div>
                <div class="contact-info-card showcase-interactive">
                  <div class="info-gfx-row">
                    ${getInfoBadgeSvg('share')}
                    <div>
                      <small>Social Channels</small>
                      <div class="social-links" style="margin-top:8px;">
                        <a href="${escapeHtml(sanitizeExternalUrl(cfg.instagram_url, 'https://instagram.com'))}" target="_blank" rel="noopener noreferrer" class="social-btn contact-social-btn" title="Instagram" aria-label="Instagram">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                        </a>
                        <a href="${escapeHtml(sanitizeExternalUrl(cfg.facebook_url, 'https://facebook.com'))}" target="_blank" rel="noopener noreferrer" class="social-btn contact-social-btn" title="Facebook" aria-label="Facebook">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                        </a>
                        <a href="${escapeHtml(sanitizeExternalUrl(cfg.whatsapp_url, 'https://whatsapp.com'))}" target="_blank" rel="noopener noreferrer" class="social-btn contact-social-btn" title="WhatsApp" aria-label="WhatsApp">
                          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 2C6.508 2 2.022 6.486 2.02 12.008a9.95 9.95 0 0 0 1.335 4.994L1.94 22l5.125-1.344a9.98 9.98 0 0 0 4.963 1.31h.004c5.522 0 10.009-4.487 10.011-10.009A9.946 9.946 0 0 0 19.11 4.93 9.943 9.943 0 0 0 12.031 2zm5.822 14.122c-.246.693-1.425 1.324-1.976 1.404-.51.076-1.158.108-1.869-.118-.43-.137-.983-.32-1.693-.627-2.977-1.285-4.921-4.294-5.07-4.492-.149-.198-1.21-1.609-1.21-3.07s.765-2.181 1.036-2.478c.27-.297.59-.371.787-.371.196 0 .393.002.566.01.181.009.425-.069.664.506.246.592.838 2.043.911 2.192.074.149.123.322.025.52-.099.198-.148.322-.295.495-.148.173-.312.387-.445.52-.148.148-.302.309-.13.606.173.297.768 1.267 1.65 2.053 1.133 1.011 2.088 1.324 2.384 1.472.297.149.47.124.643-.074.173-.198.74-.864.938-1.161.198-.297.395-.247.667-.148.272.099 1.725.814 2.021.963.296.148.494.222.567.346.074.124.074.718-.172 1.411z"/></svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Inquiry Form Panel -->
            <div class="glass-panel">
              <h3>Send Us A Message</h3>
              <p style="font-size:13px; opacity:0.8;">All inquiries are stored securely and reviewed directly by our team.</p>

              ${state.contactSubmitted ? `
                <div class="alert-banner success">
                  Thank you! Your inquiry has been received by The Hype Social team. We will reply shortly.
                </div>
              ` : ''}

              <form id="contact-form" onsubmit="handleContactSubmit(event)">
                <label>Full Name</label>
                <input id="ct-name" required maxlength="120" placeholder="Your full name">

                <label>Email Address</label>
                <input id="ct-email" type="email" required maxlength="160" placeholder="you@company.com">

                <label>Phone / WhatsApp (Optional)</label>
                <input id="ct-phone" type="tel" maxlength="30" placeholder="+91 98765 43210">

                <label>Service Interested In</label>
                <select id="ct-service">
                  <option value="General Inquiry">General Inquiry / Custom Retainer</option>
                  ${state.services.map(s => `
                    <option value="${escapeHtml(s.title)}" ${preService === s.title ? 'selected' : ''}>
                      ${escapeHtml(s.title)} (${escapeHtml(getServiceBudgetLabel(s))})
                    </option>
                  `).join('')}
                </select>

                <label>Subject</label>
                <input id="ct-subject" required maxlength="180" placeholder="Project subject or campaign goal" value="${preService ? escapeHtml(`Inquiry: ${preService}`) : ''}">

                <label>Message &amp; Project Details</label>
                <textarea id="ct-message" rows="4" required maxlength="3000" placeholder="Tell us about your brand, target audience, timeline, and goals..."></textarea>

                <button id="ct-submit-btn" class="btn c" style="width:100%; margin-top:20px;" type="submit">Send Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  login: (notice = '') => {
    const activeNotice = (typeof notice === 'string' ? notice.trim() : '') || state.authNotice;
    const isLogin = state.authTab === 'login';
    const isForgot = state.authTab === 'forgot';
    const prefillForgot = state.forgotPrefillEmail || readDraftField('auth-email') || '';
    const gmailInboxHref = state.resetSentEmail
      ? `https://mail.google.com/mail/u/?authuser=${encodeURIComponent(state.resetSentEmail)}`
      : 'https://mail.google.com';
    return `
      <section>
        <div class="wrap" style="max-width:520px;">
          <div class="glass-panel accent-top">
            <div style="text-align:center; margin-bottom:24px;">
              <h1 style="font-size:clamp(34px, 5vw, 48px); margin-bottom:8px;">
                ${isForgot ? 'Reset Password' : (isLogin ? 'Welcome Back' : 'Create Account')}
              </h1>
              <p style="margin:0; font-size:14px; opacity:0.8;">
                ${isForgot
                  ? 'Enter your Gmail or account email address to receive a password reset link.'
                  : (isLogin ? 'Sign in to access your Hype Social dashboard.' : 'Register your brand account to submit and track campaign briefs.')}
              </p>
            </div>

            ${activeNotice ? `<div class="alert-banner info">${escapeHtml(activeNotice)}</div>` : ''}

            ${isForgot ? `
              ${state.resetSentEmail ? `
                <div class="alert-banner success" style="margin-bottom:18px;">
                  Password reset link sent to <b>${escapeHtml(state.resetSentEmail)}</b>. Opening your Gmail inbox so you can click the link and set a new password.
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <a id="open-gmail-btn" class="btn c" href="${escapeHtml(gmailInboxHref)}" rel="noopener noreferrer" style="width:100%; justify-content:center;">
                    Open Gmail (${escapeHtml(state.resetSentEmail)}) &rarr;
                  </a>
                  <button type="button" class="btn w" style="width:100%;" onclick="toggleAuthTab('login')">Back to Sign In</button>
                </div>
              ` : `
                <form id="forgot-form" novalidate onsubmit="handleForgotPassword(event)">
                  <label>Account Gmail / Email Address</label>
                  <input id="forgot-email" type="email" required maxlength="160" autocomplete="email" value="${escapeHtml(prefillForgot)}" placeholder="yourname@gmail.com">
                  <button id="forgot-btn" class="btn c" style="width:100%; margin-top:20px;" type="submit">Send Reset Link &amp; Open Gmail &rarr;</button>
                </form>
                <div style="margin-top:14px; text-align:center;">
                  <button type="button" class="btn sm w" style="width:100%;" onclick="toggleAuthTab('login')">Back to Sign In</button>
                </div>
              `}
            ` : `
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:22px;">
                <button id="tab-login" class="btn sm ${isLogin ? 'c' : 'w'}" style="width:100%;" onclick="toggleAuthTab('login')">Sign In</button>
                <button id="tab-reg" class="btn sm ${isLogin ? 'w' : 'c'}" style="width:100%;" onclick="toggleAuthTab('reg')">Sign Up</button>
              </div>

              <!-- Sign In Form -->
              <form id="login-form" style="display:${isLogin ? 'block' : 'none'};" onsubmit="handleLogin(event)">
                <label>Email Address</label>
                <input id="auth-email" type="email" required maxlength="160" autocomplete="email" placeholder="you@company.com">
                <div style="display:flex; justify-content:space-between; align-items:baseline; margin:16px 0 6px;">
                  <label for="auth-pass" style="margin:0;">Password</label>
                  <button type="button" id="forgot-link-btn" onclick="openForgotPasswordTab()" style="background:none; border:none; padding:0; color:var(--red); font:700 12px 'DM Sans', sans-serif; cursor:pointer; text-decoration:underline;">Forgot Password?</button>
                </div>
                <input id="auth-pass" type="password" required maxlength="128" autocomplete="current-password" placeholder="Enter your password">
                <button id="login-btn" class="btn c" style="width:100%; margin-top:22px;" type="submit">Sign In</button>
              </form>

              <!-- Sign Up Form -->
              <form id="reg-form" style="display:${isLogin ? 'none' : 'block'};" onsubmit="handleRegister(event)">
                <label>Full Name</label>
                <input id="reg-name" required maxlength="120" autocomplete="name" placeholder="Your full name">
                <label>Business / Brand Name</label>
                <input id="reg-co" required maxlength="150" autocomplete="organization" placeholder="Your business or brand name">
                <label>Business Description</label>
                <textarea id="reg-biz-desc" rows="2" required maxlength="600" placeholder="Briefly describe your business, products, or target audience"></textarea>
                <label>Email Address</label>
                <input id="reg-email" type="email" required maxlength="160" autocomplete="email" placeholder="you@company.com">
                <label>Password (min 6 characters)</label>
                <input id="reg-pass" type="password" required minlength="6" maxlength="128" autocomplete="new-password" placeholder="Create a password">
                <button id="reg-btn" class="btn c" style="width:100%; margin-top:22px;" type="submit">Create Account</button>
              </form>

              <div class="auth-divider">or continue with</div>
              <div class="oauth-grid">
                <button type="button" class="oauth-btn" onclick="handleOAuthLogin('google')">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.2-1.4 3.6-5.5 3.6-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.1 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12S6.6 21.8 12 21.8c6.9 0 9.6-4.8 9.6-7.3 0-.5-.1-.9-.1-1.3H12z"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </div>
            `}
          </div>
        </div>
      </section>
    `;
  },

  resetPassword: () => `
    <section>
      <div class="wrap" style="max-width:520px;">
        <div class="glass-panel accent-top">
          ${state.authInitializing ? `
            <div style="text-align:center; padding:24px 0;">
              <h2 style="margin-bottom:8px;">Verifying Recovery Link</h2>
              <p style="margin:0; opacity:0.8;">Confirming your reset token securely...</p>
            </div>
          ` : state.currentUser ? `
            <div style="text-align:center; margin-bottom:24px;">
              <span class="badge" style="margin-bottom:10px;">Account Recovery</span>
              <h1 style="font-size:clamp(30px, 5vw, 44px); margin-bottom:8px;">Set New Password</h1>
              <p style="margin:0; font-size:14px; opacity:0.8;">
                Enter a strong new password for <b>${escapeHtml(state.currentUser.email)}</b>.
              </p>
            </div>
            ${state.authNotice ? `<div class="alert-banner info">${escapeHtml(state.authNotice)}</div>` : ''}
            <form id="reset-password-form" onsubmit="handleResetPasswordSubmit(event)">
              <label>New Password (min 6 characters)</label>
              <input id="reset-pass" type="password" required minlength="6" maxlength="128" autocomplete="new-password" placeholder="Enter new password">
              <label>Confirm New Password</label>
              <input id="reset-pass-confirm" type="password" required minlength="6" maxlength="128" autocomplete="new-password" placeholder="Re-enter new password">
              <button id="reset-pass-btn" class="btn c" style="width:100%; margin-top:22px;" type="submit">Update Password &amp; Continue</button>
            </form>
          ` : `
            <div style="text-align:center; padding:14px 0;">
              <span class="badge" style="margin-bottom:10px;">Recovery Expired</span>
              <h2 style="margin-bottom:8px;">Reset Link Expired</h2>
              <p style="opacity:0.82; margin-bottom:20px;">This password reset link is invalid or has expired. Request a new reset link to your Gmail inbox.</p>
              <button type="button" class="btn c" onclick="openForgotPasswordTab(); location.hash='#/login';">Request New Reset Link &rarr;</button>
            </div>
          `}
        </div>
      </div>
    </section>
  `,

  profile: () => {
    if (!state.currentUser) {
      return Views.login('Please sign in to view your profile.');
    }

    const isAdmin = state.currentUser.role === 'admin';
    const roleLabel = isAdmin
      ? (canSwitchViews() ? 'Agency Administrator (Client View Switch Enabled)' : 'Agency Administrator (Admin-Only)')
      : 'Client Account';
    return `
      <section>
        <div class="wrap">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:28px; flex-wrap:wrap; gap:14px;">
            <div>
              <h1>Your Profile</h1>
              <p style="margin:0;">Manage your account and brand details for The Hype Social.</p>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              ${isAdmin ? '<button type="button" class="btn sm c" onclick="navigatePortal(\'admin\')">Admin Dashboard &rarr;</button>' : ''}
              ${(!isAdmin || canSwitchViews()) ? '<button type="button" class="btn sm w" onclick="navigatePortal(\'user\')">My Briefs &rarr;</button>' : ''}
              <button class="btn sm w" onclick="logout()">Sign Out</button>
            </div>
          </div>

          <div class="two-col">
            <div class="glass-panel accent-left">
              <h2>Account Overview</h2>
              <div class="contact-info-list">
                <div class="contact-info-card">
                  <small>Account Role</small>
                  <div><b>${roleLabel}</b></div>
                </div>
                <div class="contact-info-card">
                  <small>Full Name</small>
                  <div>${escapeHtml(state.currentUser.name)}</div>
                </div>
                <div class="contact-info-card">
                  <small>Email Address</small>
                  <div>${escapeHtml(state.currentUser.email)}</div>
                </div>
                <div class="contact-info-card">
                  <small>Business / Brand</small>
                  <div>${escapeHtml(state.currentUser.company || 'Not set yet')}</div>
                </div>
                <div class="contact-info-card">
                  <small>Business Description</small>
                  <div>${escapeHtml(state.currentUser.businessDescription || 'No business description added yet.')}</div>
                </div>
                ${(!isAdmin || canSwitchViews()) ? `
                  <div class="contact-info-card">
                    <small>Submitted Briefs</small>
                    <div>${state.userBriefs.length} project brief(s)</div>
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="glass-panel">
              <h3>Update Business Profile</h3>
              <p style="font-size:13px; opacity:0.8;">Keep your name, brand name, and business description updated.</p>
              <form onsubmit="handleSaveProfile(event, 'page')">
                <label>Full Name</label>
                <input id="page-prof-name" required maxlength="120" value="${escapeHtml(state.currentUser.name)}">
                <label>Business / Brand Name</label>
                <input id="page-prof-company" required maxlength="150" value="${escapeHtml(state.currentUser.company || '')}" placeholder="Your business or brand name">
                <label>Business Description</label>
                <textarea id="page-prof-desc" rows="4" maxlength="600" placeholder="Briefly describe your business, products, or target audience">${escapeHtml(state.currentUser.businessDescription || '')}</textarea>
                <button id="page-prof-btn" class="btn c" style="width:100%; margin-top:20px;" type="submit">Save Profile Changes</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  user: () => {
    if (!state.currentUser) {
      return Views.login('Please sign in with your Client account to access your dashboard.');
    }
    if (state.currentUser.role === 'admin' && !canSwitchViews()) {
      return `
        <section>
          <div class="wrap" style="max-width:620px;">
            <div class="glass-panel accent-top" style="text-align:center;">
              <h2>Signed In As Administrator</h2>
              <p style="opacity:0.85;">You are signed in with an admin-only account.</p>
              <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top:18px;">
                <button type="button" class="btn c" onclick="navigatePortal('admin')">Open Admin Dashboard &rarr;</button>
                <button class="btn w" onclick="logout()">Sign Out</button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    const isCustomSelected = state.preselectedService === 'Custom Plan' || state.preselectedService === 'Custom Scope';
    const defaultService = isCustomSelected
      ? null
      : (state.services.find(s => s.title === state.preselectedService) || state.services[0]);
    const approvedCount = state.userBriefs.filter(b => b.status === 'Approved').length;
    const activeCount = state.userBriefs.filter(b => b.status === 'Submitted' || b.status === 'In Progress').length;

    return `
      <section>
        <div class="wrap">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:24px; flex-wrap:wrap; gap:14px;">
            <div>
              <h1>Client Dashboard</h1>
              <p style="margin:0;">Signed in as <b>${escapeHtml(state.currentUser.name)}</b>${state.currentUser.company ? ` (${escapeHtml(state.currentUser.company)})` : ''}.</p>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              ${canSwitchViews() ? '<button type="button" class="btn sm c" onclick="navigatePortal(\'admin\')">Admin Panel &rarr;</button>' : ''}
              <button class="btn sm w" onclick="openEditProfileModal()">Edit Business Info</button>
              <button class="btn sm w" onclick="logout()">Sign Out</button>
            </div>
          </div>

          <!-- Brand Profile Summary -->
          <div class="glass-panel accent-left" style="padding:22px 26px; margin-bottom:24px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap;">
              <div>
                <small style="color:var(--red); font-weight:700; text-transform:uppercase; letter-spacing:0.5px; opacity:1;">Your Brand Profile</small>
                <h3 style="margin:4px 0 6px;">${escapeHtml(state.currentUser.company || 'Add Your Business Name')}</h3>
                <p style="margin:0; font-size:14px; opacity:0.88;">
                  ${state.currentUser.businessDescription
                    ? escapeHtml(state.currentUser.businessDescription)
                    : 'No business description added yet. Click "Edit Business Info" so our creative team understands your brand.'}
                </p>
              </div>
              <div style="font-size:13px; opacity:0.75;">${escapeHtml(state.currentUser.email)}</div>
            </div>
          </div>

          <!-- Client Metrics -->
          <div class="metrics-row">
            <div class="metric-card">
              <small>YOUR BRIEFS</small>
              <div class="val">${state.userBriefs.length}</div>
            </div>
            <div class="metric-card">
              <small>IN REVIEW / PROGRESS</small>
              <div class="val red">${activeCount}</div>
            </div>
            <div class="metric-card">
              <small>APPROVED</small>
              <div class="val green">${approvedCount}</div>
            </div>
          </div>

          <div class="two-col">
            <!-- CREATE: Submit New Brief -->
            <div class="glass-panel">
              <h3>Submit New Brief</h3>
              <p style="font-size:13px; opacity:0.8;">Send a campaign brief directly to our creative directors.</p>

              <form onsubmit="handleCreateBrief(event)">
                <label>Campaign Title</label>
                <input id="bf-title" required maxlength="200" placeholder="Campaign name or launch title">

                <label>Service / Package</label>
                ${state.services.length ? `
                  <select id="bf-service" onchange="handleServiceSelectChange(this)">
                    ${state.services.map(s => `
                      <option value="${escapeHtml(s.title)}" data-budget="${escapeHtml(getServiceBudgetLabel(s))}" ${state.preselectedService === s.title ? 'selected' : ''}>
                        ${escapeHtml(s.title)} &mdash; ${escapeHtml(getServiceBudgetLabel(s))}
                      </option>
                    `).join('')}
                    <option value="Custom Plan" data-budget="" ${isCustomSelected ? 'selected' : ''}>Custom Plan (Tailored Scope)</option>
                  </select>
                ` : `
                  <input id="bf-service" required maxlength="180" placeholder="e.g. Social Media Management or Custom Plan" value="${escapeHtml(state.preselectedService || '')}">
                `}

                <div id="bf-standard-fields" ${isCustomSelected ? 'hidden' : ''}>
                  <label>Estimated Budget (Locked to Package)</label>
                  <input id="bf-budget" class="locked-input" readonly ${isCustomSelected ? '' : 'required'} maxlength="100" value="${escapeHtml(getServiceBudgetLabel(defaultService))}" title="Fixed package pricing is locked. Select Custom Plan to propose a custom budget.">

                  <label>Deliverables &amp; Requirements</label>
                  <textarea id="bf-deliv" rows="3" ${isCustomSelected ? '' : 'required'} maxlength="3000" placeholder="Describe the deliverables, channels, and timeline you need"></textarea>
                </div>

                <div id="bf-custom-fields" class="custom-plan-box" ${isCustomSelected ? '' : 'hidden'}>
                  <label>Custom Plan Expected Budget</label>
                  <input id="bf-custom-budget" ${isCustomSelected ? 'required' : ''} maxlength="100" placeholder="e.g. ₹12,000/month or ₹25,000 one-time">

                  <label>Custom Plan Description</label>
                  <textarea id="bf-custom-desc" rows="4" ${isCustomSelected ? 'required' : ''} maxlength="3000" placeholder="Describe your custom plan deliverables, platforms, goals, and timeline"></textarea>
                </div>

                <button class="btn c" style="width:100%; margin-top:18px;" type="submit">Send Brief To Agency</button>
              </form>
            </div>

            <!-- READ, UPDATE, DELETE: My Submitted Briefs -->
            <div>
              <h3>Your Submitted Briefs (${state.userBriefs.length})</h3>
              ${state.userBriefs.length ? state.userBriefs.map(b => `
                <div class="brief-card">
                  <div class="brief-top">
                    <div>
                      <h3 style="margin:0 0 4px;">${escapeHtml(b.title)}</h3>
                      <small>Service: <b>${escapeHtml(b.service)}</b> &middot; Ref: <b>#${escapeHtml(b.id)}</b> &middot; Date: ${escapeHtml(b.date_formatted || '')}</small>
                    </div>
                    <span class="status-pill ${escapeHtml((b.status || 'Submitted').replace(/\s+/g, '-'))}">${escapeHtml(b.status)}</span>
                  </div>

                  <div class="brief-specs">
                    <div><b>Budget:</b> ${escapeHtml(b.budget)}</div>
                    <div><b>Company:</b> ${escapeHtml(b.company)}</div>
                  </div>

                  <p style="font-size:14px; margin:8px 0;"><b>Requested Deliverables:</b> ${escapeHtml(b.deliverables)}</p>

                  <div class="feedback-note">
                    <b>Agency Director Feedback:</b> ${escapeHtml(b.admin_note || 'Brief received. Assigned to director for review.')}
                  </div>

                  <div style="display:flex; gap:8px; margin-top:14px;">
                    <button class="btn sm w" onclick="openEditModal(${Number(b.id)})">Edit Brief</button>
                    <button class="btn sm danger" onclick="handleDeleteBrief(${Number(b.id)})">Cancel Brief</button>
                  </div>
                </div>
              `).join('') : `
                <div class="glass-panel" style="text-align:center; padding:36px;">
                  <p>No briefs submitted yet.</p>
                  <small>Use the form on the left to send your campaign brief.</small>
                </div>
              `}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  admin: () => {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
      return Views.home();
    }

    return `
      <section>
        <div class="wrap">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:28px; flex-wrap:wrap; gap:14px;">
            <div>
              <h1>Agency Admin Panel</h1>
              <p style="margin:0;">Logged in as <b>${escapeHtml(state.currentUser.name)}</b> (${escapeHtml(state.currentUser.email)}) &middot; Live Workspace</p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              ${canSwitchViews() ? '<button type="button" class="btn sm w" onclick="navigatePortal(\'user\')">Client View</button>' : ''}
              <button type="button" class="btn sm w" onclick="refreshAllData(); showToast(\'Workspace data refreshed.\');" title="Refresh Data" aria-label="Refresh Data">&#8635; Refresh</button>
              <button class="btn sm w" onclick="logout()">Sign Out</button>
            </div>
          </div>

          <div class="metrics-row">
            <div class="metric-card">
              <small>CLIENT BRIEFS</small>
              <div class="val red">${state.allBriefs.length}</div>
            </div>
            <div class="metric-card">
              <small>CONTACT INQUIRIES</small>
              <div class="val">${state.inquiries.length}</div>
            </div>
            <div class="metric-card">
              <small>REGISTERED USERS</small>
              <div class="val green">${state.clients.length}</div>
            </div>
            <div class="metric-card">
              <small>ACTIVE SERVICES</small>
              <div class="val">${state.services.length}</div>
            </div>
          </div>

          <div class="db-tabs">
            <button class="db-tab-btn ${state.adminTab === 'briefs' ? 'active' : ''}" onclick="switchAdminTab('briefs')">Client Briefs (${state.allBriefs.length})</button>
            <button class="db-tab-btn ${state.adminTab === 'inquiries' ? 'active' : ''}" onclick="switchAdminTab('inquiries')">Contact Inquiries (${state.inquiries.length})</button>
            <button class="db-tab-btn ${state.adminTab === 'clients' ? 'active' : ''}" onclick="switchAdminTab('clients')">Users &amp; Access (${state.clients.length})</button>
            <button class="db-tab-btn ${state.adminTab === 'services' ? 'active' : ''}" onclick="switchAdminTab('services')">Services (${state.services.length})</button>
            <button class="db-tab-btn ${state.adminTab === 'works' ? 'active' : ''}" onclick="switchAdminTab('works')">Case Studies (${state.works.length})</button>
            <button class="db-tab-btn ${state.adminTab === 'settings' ? 'active' : ''}" onclick="switchAdminTab('settings')">Contact Settings</button>
          </div>

          ${state.adminTab === 'briefs' ? Views.adminBriefs() : ''}
          ${state.adminTab === 'inquiries' ? Views.adminInquiries() : ''}
          ${state.adminTab === 'clients' ? Views.adminClients() : ''}
          ${state.adminTab === 'services' ? Views.adminServices() : ''}
          ${state.adminTab === 'works' ? Views.adminWorks() : ''}
          ${state.adminTab === 'settings' ? Views.adminSettings() : ''}
        </div>
      </section>
    `;
  },

  adminClients: () => {
    const adminAccounts = state.clients.filter(c => c.role === 'admin');
    const clientAccounts = state.clients.filter(c => c.role !== 'admin');
    const adminLimitReached = adminAccounts.length >= MAX_ADMIN_ACCOUNTS;

    const renderAccountCard = (c) => {
      const isSelf = c.id === state.currentUser?.id;
      const isAccountAdmin = c.role === 'admin';
      const hasSwitch = Boolean(c.can_switch_views);
      const isActive = c.is_active !== false;
      return `
        <div class="brief-card">
              <div class="brief-top">
                <div>
                  <h3 style="margin:0 0 4px;">${escapeHtml(c.company || c.name)}</h3>
                  <small>Contact: <b>${escapeHtml(c.name)}</b> &middot; ${escapeHtml(c.email)} ${isSelf ? '&middot; <b>(You)</b>' : ''}</small>
                </div>
                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                  <span class="status-pill ${isAccountAdmin ? 'Approved' : 'Submitted'}">${isAccountAdmin ? 'Admin' : 'Client'}</span>
                  ${isAccountAdmin ? `<span class="tag">${hasSwitch ? 'Client Switch ON' : 'Admin-Only'}</span>` : ''}
                  ${!isActive ? '<span class="status-pill Rejected">Suspended</span>' : ''}
                  <span class="tag">${escapeHtml(new Date(c.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))}</span>
                </div>
              </div>
              <p style="font-size:14px; margin:8px 0 0;">
                <b>Business Description:</b> ${c.business_description ? escapeHtml(c.business_description) : '<span style="opacity:0.6;">No description provided yet.</span>'}
              </p>
              <div style="display:flex; gap:8px; margin-top:14px; flex-wrap:wrap;">
                ${isAccountAdmin ? `
                  <button class="btn sm w" data-user-id="${escapeHtml(c.id)}" data-role="admin" data-switch="${hasSwitch ? '0' : '1'}" onclick="handleUpdateUserAccessFromBtn(this)">
                    ${hasSwitch ? 'Disable Client Switch' : 'Enable Client Switch'}
                  </button>
                  ${!isSelf ? `
                    <button class="btn sm w" data-user-id="${escapeHtml(c.id)}" data-role="user" data-switch="0" onclick="handleUpdateUserAccessFromBtn(this)">
                      Remove Admin Role
                    </button>
                    <button class="btn sm ${isActive ? 'danger' : 'c'}" data-user-id="${escapeHtml(c.id)}" data-active="${isActive ? '0' : '1'}" onclick="handleToggleUserActiveFromBtn(this)">
                      ${isActive ? 'Suspend User' : 'Unsuspend User'}
                    </button>
                  ` : ''}
                ` : `
                  <button class="btn sm c" data-user-id="${escapeHtml(c.id)}" data-role="admin" data-switch="0" ${adminLimitReached || !isActive ? 'disabled title="Available for active accounts within 4-admin cap"' : ''} onclick="handleUpdateUserAccessFromBtn(this)">
                    Make Admin (Admin-Only)
                  </button>
                  <button class="btn sm w" data-user-id="${escapeHtml(c.id)}" data-role="admin" data-switch="1" ${adminLimitReached || !isActive ? 'disabled title="Available for active accounts within 4-admin cap"' : ''} onclick="handleUpdateUserAccessFromBtn(this)">
                    Make Admin + Client Switch
                  </button>
                  <button class="btn sm ${isActive ? 'danger' : 'c'}" data-user-id="${escapeHtml(c.id)}" data-active="${isActive ? '0' : '1'}" onclick="handleToggleUserActiveFromBtn(this)">
                    ${isActive ? 'Suspend User' : 'Unsuspend User'}
                  </button>
                `}
              </div>
        </div>
      `;
    };

    return `
      <div>
        <h2>Admin Accounts (${adminAccounts.length} / ${MAX_ADMIN_ACCOUNTS} Max)</h2>
        ${adminLimitReached ? `<div class="alert-banner info">Admin account limit reached (${adminAccounts.length}/${MAX_ADMIN_ACCOUNTS}). Revoke an existing admin before promoting another account.</div>` : ''}
        ${adminAccounts.length ? adminAccounts.map(renderAccountCard).join('') : '<div class="glass-panel"><p style="margin:0;">No admin accounts found.</p></div>'}

        <h2 style="margin-top:30px;">Registered Clients (${clientAccounts.length})</h2>
        ${clientAccounts.length ? clientAccounts.map(renderAccountCard).join('') : '<div class="glass-panel"><p style="margin:0;">No client accounts registered yet.</p></div>'}
      </div>
    `;
  },

  adminBriefs: () => `
    <div>
      <h2>Review Client Briefs</h2>
      ${state.allBriefs.length ? state.allBriefs.map(b => {
        const status = b.status || 'Submitted';
        const isFinalized = status === 'Approved' || status === 'Rejected';
        const isEditingDecision = Number(state.editingBriefStatusId) === Number(b.id);
        return `
        <div class="brief-card">
          <div class="brief-top">
            <div>
              <h3 style="margin:0 0 4px;">${escapeHtml(b.title)}</h3>
              <span class="tag">Ref #${escapeHtml(b.id)}${b.date_formatted ? ` &middot; ${escapeHtml(b.date_formatted)}` : ''}</span>
            </div>
            <span class="status-pill ${escapeHtml(status.replace(/\s+/g, '-'))}">${escapeHtml(status)}</span>
          </div>

          <div class="brief-client-box">
            <div class="brief-client-field">
              <small>Client Name</small>
              <strong>${escapeHtml(b.user_name || 'N/A')}</strong>
            </div>
            <div class="brief-client-field">
              <small>Company / Brand</small>
              <strong>${escapeHtml(b.company || 'N/A')}</strong>
            </div>
            <div class="brief-client-field">
              <small>Client Email</small>
              <a href="mailto:${escapeHtml(b.user_email || '')}">${escapeHtml(b.user_email || 'N/A')}</a>
            </div>
          </div>

          <div class="brief-specs">
            <div><b>Service:</b> ${escapeHtml(b.service)}</div>
            <div><b>Budget:</b> ${escapeHtml(b.budget)}</div>
          </div>

          <p style="font-size:14px; margin:8px 0;"><b>Deliverables Scope:</b> ${escapeHtml(b.deliverables)}</p>

          <div style="margin-top:16px; border-top:1px solid var(--line); padding-top:14px;">
            <label style="margin-top:0;">Director Feedback Note to Client:</label>
            <input id="note-${Number(b.id)}" value="${escapeHtml(b.admin_note || '')}" placeholder="Write feedback note for client...">

            <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap; align-items:center;">
              ${!isFinalized ? `
                <button class="btn sm c" onclick="handleAdminStatus(${Number(b.id)}, 'Approved')">Approve Brief</button>
                <button class="btn sm w" onclick="handleAdminStatus(${Number(b.id)}, 'In Progress')">Set In Progress</button>
                <button class="btn sm w" onclick="handleAdminStatus(${Number(b.id)}, 'Submitted')">Set Submitted</button>
                <button class="btn sm w" onclick="handleAdminStatus(${Number(b.id)}, 'Rejected')">Reject Brief</button>
              ` : isEditingDecision ? `
                <div class="brief-decision-edit-bar">
                  <select id="decision-select-${Number(b.id)}" class="brief-decision-select" aria-label="Change brief decision">
                    <option value="Approved" ${status === 'Approved' ? 'selected' : ''}>Approved</option>
                    <option value="Rejected" ${status === 'Rejected' ? 'selected' : ''}>Rejected</option>
                  </select>
                  <button type="button" class="btn sm c" onclick="handleApplyBriefDecision(${Number(b.id)})">Save Decision</button>
                  <button type="button" class="btn sm w" onclick="toggleEditBriefDecision(null)">Cancel</button>
                </div>
              ` : `
                <button type="button" class="btn sm w" onclick="toggleEditBriefDecision(${Number(b.id)})">Edit Decision</button>
              `}
              <button class="btn sm w" onclick="handleAdminSaveNote(${Number(b.id)})">Save Note Only</button>
              <button class="btn sm danger" onclick="handleAdminDeleteBrief(${Number(b.id)})">Delete Brief</button>
            </div>
          </div>
        </div>
      `;
      }).join('') : '<div class="glass-panel"><p style="margin:0;">No client briefs submitted yet.</p></div>'}
    </div>
  `,

  adminInquiries: () => `
    <div>
      <h2>Contact Form Inquiries</h2>
      ${state.inquiries.length ? state.inquiries.map(inq => `
        <div class="brief-card">
          <div class="brief-top">
            <div>
              <h3 style="margin:0 0 4px;">${escapeHtml(inq.subject || 'Project Inquiry')}</h3>
              <small>From: <b>${escapeHtml(inq.name)}</b> &middot; ${escapeHtml(inq.email)} ${inq.phone ? `&middot; ${escapeHtml(inq.phone)}` : ''}</small>
            </div>
            <span class="status-pill ${escapeHtml(inq.status || 'New')}">${escapeHtml(inq.status || 'New')}</span>
          </div>

          <div class="brief-specs">
            <div><b>Service Interest:</b> ${escapeHtml(inq.service_interest || 'General Inquiry')}</div>
            <div><b>Received:</b> ${escapeHtml(new Date(inq.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))}</div>
          </div>

          <p style="font-size:14px; margin:8px 0;">${escapeHtml(inq.message)}</p>

          <div style="display:flex; gap:8px; margin-top:14px; flex-wrap:wrap;">
            <button class="btn sm w" onclick="handleInquiryStatus(${Number(inq.id)}, 'Reviewed')">Mark Reviewed</button>
            <button class="btn sm c" onclick="handleInquiryStatus(${Number(inq.id)}, 'Replied')">Mark Replied</button>
            <button class="btn sm danger" onclick="handleDeleteInquiry(${Number(inq.id)})">Delete</button>
          </div>
        </div>
      `).join('') : '<div class="glass-panel"><p style="margin:0;">No contact inquiries received yet.</p></div>'}
    </div>
  `,

  adminServices: () => `
    <div>
      <h2>Manage Agency Services</h2>
      <div class="two-col">
        <div class="glass-panel">
          <h3>Add New Service</h3>
          <form onsubmit="handleCreateService(event)">
            <label>Service Title</label>
            <input id="srv-title" required placeholder="Service package name">
            <label>Currency Symbol &amp; Amount</label>
            <div class="currency-amount-row">
              <select id="srv-currency" aria-label="Currency symbol" onchange="updateServiceAmountPreview('srv')">
                <option value="₹">&#8377; Rupees (/rupees)</option>
                <option value="$">$ USD (/usd)</option>
              </select>
              <input id="srv-amount" required placeholder="e.g. 7500" oninput="updateServiceAmountPreview('srv')">
            </div>
            <div id="srv-amount-preview" class="currency-preview-note">Preview: Auto-suffixes /rupees or /usd</div>
            <label>Estimated Duration</label>
            <div class="duration-amount-row">
              <input id="srv-dur-num" type="number" min="1" max="100" step="1" value="1" required aria-label="Duration number" oninput="updateServiceDurationPreview('srv')" onchange="updateServiceDurationPreview('srv')">
              <select id="srv-dur-unit" required aria-label="Duration unit" onchange="updateServiceDurationPreview('srv')">
                <option value="Weekly">Weekly (Week / Weeks)</option>
                <option value="Monthly" selected>Monthly (Month / Months)</option>
                <option value="Yearly">Yearly (Year / Years)</option>
                <option value="By Project">By Project</option>
              </select>
            </div>
            <div id="srv-dur-preview" class="currency-preview-note">Saved Duration: 1 Month</div>
            <label>Description</label>
            <textarea id="srv-desc" rows="2" required placeholder="Describe what is included"></textarea>
            <label>Key Features (comma-separated, optional)</label>
            <input id="srv-features" placeholder="Feature 1, Feature 2, Feature 3">
            <button class="btn c" style="width:100%; margin-top:16px;" type="submit">Publish Service</button>
          </form>
        </div>

        <div>
          <h3>Published Services (${state.services.length})</h3>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${state.services.length ? state.services.map(s => `
              <div class="service-list-item">
                <div>
                  <b>${escapeHtml(s.title)}</b> &mdash; <small style="color:var(--red); font-weight:700;">${escapeHtml(getServiceDisplayPrice(s))}</small> <small>&middot; ${escapeHtml(s.duration || '')}</small>
                </div>
                <div style="display:flex; gap:8px;">
                  <button class="btn sm w" onclick="openEditServiceModal(${Number(s.id)})">Edit</button>
                  <button class="btn sm danger" onclick="handleDeleteService(${Number(s.id)})">Delete</button>
                </div>
              </div>
            `).join('') : '<div class="glass-panel"><p style="margin:0;">No services published yet. Add your real packages on the left.</p></div>'}
          </div>
        </div>
      </div>
    </div>
  `,

  adminWorks: () => `
    <div>
      <h2>Manage Showcase Case Studies</h2>
      <div class="two-col">
        <div class="glass-panel">
          <h3>Add Case Study</h3>
          <form onsubmit="handleCreateWork(event)">
            <label>Campaign Title</label>
            <input id="wrk-title" required placeholder="Campaign or project name">
            <label>Client Name</label>
            <input id="wrk-client" required placeholder="Client brand name">
            <label>Region</label>
            <input id="wrk-region" required placeholder="e.g. India / Global">
            <label>Category</label>
            <input id="wrk-cat" required placeholder="e.g. Brand Launch">
            <label>Year</label>
            <input id="wrk-year" required placeholder="2026">
            <label>Description</label>
            <textarea id="wrk-desc" rows="3" required placeholder="Summarize the campaign results and deliverables"></textarea>
            <button class="btn c" style="width:100%; margin-top:16px;" type="submit">Publish Case Study</button>
          </form>
        </div>

        <div>
          <h3>Published Case Studies (${state.works.length})</h3>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${state.works.length ? state.works.map(w => `
              <div class="service-list-item">
                <div>
                  <b>${escapeHtml(w.title)}</b> &mdash; <small>${escapeHtml(w.category)} (${escapeHtml(w.year)})</small>
                </div>
                <div style="display:flex; gap:8px;">
                  <button class="btn sm w" onclick="openEditWorkModal(${Number(w.id)})">Edit</button>
                  <button class="btn sm danger" onclick="handleDeleteWork(${Number(w.id)})">Delete</button>
                </div>
              </div>
            `).join('') : '<div class="glass-panel"><p style="margin:0;">No case studies published yet. Add real client work on the left.</p></div>'}
          </div>
        </div>
      </div>
    </div>
  `,

  adminSettings: () => {
    const cfg = state.siteSettings || DEFAULT_CONTACT_SETTINGS;
    return `
      <div>
        <h2>Dynamic Contact Us Settings</h2>
        <p style="font-size:14px; opacity:0.85; margin-bottom:20px;">
          Updates saved here appear immediately across the Contact page and website footer for all visitors.
        </p>
        <div class="two-col">
          <div class="glass-panel">
            <h3>Studio Contact Information</h3>
            <form onsubmit="handleSaveSiteSettings(event)">
              <label>Direct Contact Email</label>
              <input id="set-email" type="email" required maxlength="160" value="${escapeHtml(cfg.contact_email)}">

              <label>Phone / WhatsApp Number</label>
              <input id="set-phone" required maxlength="60" value="${escapeHtml(cfg.contact_phone)}">

              <label>Studio Headquarters Address</label>
              <input id="set-address" required maxlength="250" value="${escapeHtml(cfg.contact_address)}">

              <label>Studio Hours</label>
              <input id="set-hours" required maxlength="160" value="${escapeHtml(cfg.contact_hours)}">

              <label>Instagram URL</label>
              <input id="set-ig" type="url" maxlength="250" value="${escapeHtml(cfg.instagram_url)}">

              <label>Facebook URL</label>
              <input id="set-fb" type="url" maxlength="250" value="${escapeHtml(cfg.facebook_url)}">

              <label>WhatsApp URL</label>
              <input id="set-wa" type="url" maxlength="250" value="${escapeHtml(cfg.whatsapp_url)}">

              <button id="save-settings-btn" class="btn c" style="width:100%; margin-top:20px;" type="submit">Save Contact Settings</button>
            </form>
          </div>

          <div class="glass-panel accent-left">
            <h3>Live Preview</h3>
            <p style="font-size:13px; opacity:0.8;">How visitors currently see your studio contact details:</p>
            <div class="contact-info-list">
              <div class="contact-info-card">
                <small>Studio Headquarters</small>
                <div>${escapeHtml(cfg.contact_address)}</div>
              </div>
              <div class="contact-info-card">
                <small>Direct Email</small>
                <div>${escapeHtml(cfg.contact_email)}</div>
              </div>
              <div class="contact-info-card">
                <small>Phone / WhatsApp</small>
                <div>${escapeHtml(cfg.contact_phone)}</div>
              </div>
              <div class="contact-info-card">
                <small>Studio Hours</small>
                <div>${escapeHtml(cfg.contact_hours)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  notFound: () => `
    <div style="min-height:60vh; display:flex; align-items:center; justify-content:center; padding:32px 0;">
      <div class="glass-panel accent-top" style="max-width:560px; width:100%; text-align:center; padding:44px 30px;">
        <span class="badge" style="margin-bottom:14px;">Error 404</span>
        <div style="font-family:'Anton', sans-serif; font-size:clamp(4rem, 11vw, 6.5rem); line-height:0.95; color:var(--red); letter-spacing:2px;">404</div>
        <h1 style="margin:12px 0 10px;">Page Not Found</h1>
        <p style="opacity:0.8; line-height:1.6; margin:0 auto 26px; max-width:42ch;">
          The page you are looking for does not exist or may have been moved. Jump back to our main showcase or reach out to our team.
        </p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <a class="btn c" href="#/home">Go to Showcase &rarr;</a>
          <a class="btn w" href="#/services">Services &amp; Pricing</a>
          <a class="btn w" href="#/contact">Contact Us</a>
        </div>
      </div>
    </div>
  `,

  errorPage: (message = '') => `
    <div style="min-height:60vh; display:flex; align-items:center; justify-content:center; padding:32px 0;">
      <div class="glass-panel accent-top" style="max-width:560px; width:100%; text-align:center; padding:44px 30px;">
        <span class="badge" style="margin-bottom:14px;">Application Notice</span>
        <div style="font-family:'Anton', sans-serif; font-size:clamp(3.4rem, 9vw, 5rem); line-height:0.95; color:var(--red); letter-spacing:2px;">ERROR</div>
        <h1 style="margin:12px 0 10px;">Something Went Wrong</h1>
        <p style="opacity:0.8; line-height:1.6; margin:0 auto 22px; max-width:44ch;">
          We hit an unexpected issue while loading this screen. Your saved data is safe—use the button below to recover cleanly.
        </p>
        ${message ? `<div class="alert-banner error" style="text-align:left; font-size:12px; margin-bottom:20px;">${escapeHtml(message)}</div>` : ''}
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="btn c" onclick="recoverFromAppError()">Return to Showcase &rarr;</button>
          <a class="btn w" href="#/contact">Contact Support</a>
        </div>
      </div>
    </div>
  `,

  offlinePage: () => `
    <div style="min-height:60vh; display:flex; align-items:center; justify-content:center; padding:32px 0;">
      <div class="glass-panel accent-top" style="max-width:560px; width:100%; text-align:center; padding:44px 30px;">
        <span class="badge" style="margin-bottom:14px; color:var(--red);">Connection Offline</span>
        <div style="font-family:'Anton', sans-serif; font-size:clamp(3rem, 9vw, 5.2rem); line-height:0.95; color:var(--red); letter-spacing:2px;">NO INTERNET</div>
        <h1 style="margin:12px 0 10px;">Internet Connection Required</h1>
        <p style="opacity:0.82; line-height:1.6; margin:0 auto 24px; max-width:44ch;">
          Your internet connection appears to be turned off. Navigation tabs, features, client portal, and Sign In are locked while offline to protect live workspace data.
        </p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" id="offline-retry-btn" class="btn c" onclick="retryOnlineConnection()">Retry Connection</button>
        </div>
      </div>
    </div>
  `
};

// ==============================================================================
// 5. MASTER RENDER & ROUTER
// ==============================================================================
function replaceHashSilently(hash) {
  if (location.hash === hash) return;
  if (typeof window !== 'undefined' && window.history?.replaceState) {
    window.history.replaceState(null, '', hash);
  }
  location.hash = hash;
}

function navigatePortal(view) {
  if (!requireOnlineConnection()) return;
  probeInternetConnectivity();
  state.notifOpen = false;
  if (!state.currentUser) {
    location.hash = '#/login';
    return;
  }
  const isAdmin = state.currentUser.role === 'admin';
  if (view === 'admin' && !isAdmin) {
    view = 'user';
  }
  if (view === 'user' && isAdmin && !canSwitchViews()) {
    view = 'admin';
  }
  state.portalView = view;
  saveSessionNavState();
  if (location.hash !== '#/portal') {
    location.hash = '#/portal';
  } else {
    render();
  }
}

const memorySeenNotifs = {};

function getSeenNotifSet() {
  if (!state.currentUser?.id) return new Set();
  const key = `hype_seen_notifs_${state.currentUser.id}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) return new Set(JSON.parse(raw));
  } catch {
    // Fallback to memory store
  }
  return new Set(memorySeenNotifs[key] || []);
}

function saveSeenNotifSet(seenSet) {
  if (!state.currentUser?.id) return;
  const key = `hype_seen_notifs_${state.currentUser.id}`;
  const arr = Array.from(seenSet).slice(-100);
  memorySeenNotifs[key] = arr;
  try {
    localStorage.setItem(key, JSON.stringify(arr));
  } catch {
    // Ignore storage quota errors
  }
}

function getUserNotifications() {
  if (!state.currentUser) return [];
  const seen = getSeenNotifSet();
  const items = [];

  for (const b of state.userBriefs) {
    const status = b.status || 'Submitted';
    const sig = `brief:${b.id}:${status}:${b.admin_note || ''}`;
    let heading = `Brief Submitted: ${b.title}`;
    if (status === 'Approved') heading = `Brief Accepted: ${b.title}`;
    else if (status === 'Rejected') heading = `Brief Rejected: ${b.title}`;
    else if (status === 'In Progress') heading = `In Progress: ${b.title}`;

    const defaultMsg =
      status === 'Approved'
        ? 'Your brief has been approved by our team.'
        : status === 'Rejected'
          ? 'Please review the agency feedback note and adjust your brief.'
          : status === 'In Progress'
            ? 'Our creative team is actively working on your campaign.'
            : 'Brief received and queued for agency director review.';

    items.push({
      sig,
      status,
      statusClass: status.replace(/\s+/g, '-'),
      title: heading,
      message: b.admin_note || defaultMsg,
      meta: `${b.service || 'Package'} · Ref #${b.id}${b.date_formatted ? ` · ${b.date_formatted}` : ''}`,
      portalTarget: (state.currentUser.role === 'admin' && !canSwitchViews()) ? 'admin' : 'user',
      adminTabTarget: 'briefs',
      unread: !seen.has(sig)
    });
  }

  if (state.currentUser.role === 'admin') {
    for (const b of state.allBriefs) {
      if (b.user_id === state.currentUser.id || (b.status || 'Submitted') !== 'Submitted') continue;
      const sig = `admin_brief:${b.id}:${b.status}`;
      items.push({
        sig,
        status: 'New Brief',
        statusClass: 'Submitted',
        title: `New Brief from ${b.user_name || 'Client'}: ${b.title}`,
        message: `${b.service || 'Package'} · ${b.budget || ''}`,
        meta: `Ref #${b.id}${b.date_formatted ? ` · ${b.date_formatted}` : ''}`,
        portalTarget: 'admin',
        adminTabTarget: 'briefs',
        unread: !seen.has(sig)
      });
    }
    for (const inq of state.inquiries) {
      if ((inq.status || 'New') !== 'New') continue;
      const sig = `admin_inq:${inq.id}:${inq.status || 'New'}`;
      items.push({
        sig,
        status: 'New',
        statusClass: 'New',
        title: `Inquiry: ${inq.subject || 'Project Inquiry'}`,
        message: `From ${inq.name} (${inq.email})`,
        meta: inq.service_interest || 'General Inquiry',
        portalTarget: 'admin',
        adminTabTarget: 'inquiries',
        unread: !seen.has(sig)
      });
    }
  }

  return items.filter(item => !seen.has(item.sig));
}

let openedNotifSigs = [];

function flushViewedNotifs() {
  if (!openedNotifSigs.length) return;
  const seen = getSeenNotifSet();
  for (const sig of openedNotifSigs) {
    if (sig) seen.add(sig);
  }
  saveSeenNotifSet(seen);
  openedNotifSigs = [];
}

function renderUserActions(activePortalTab = '') {
  const userBox = $('#user-status');
  if (!userBox) return;
  if (!state.currentUser) {
    openedNotifSigs = [];
    userBox.innerHTML = '<a class="btn sm c" href="#/login">Sign In</a>';
    return;
  }

  const notifs = getUserNotifications();
  const unreadCount = notifs.length;
  const badgeText = unreadCount > 9 ? '9+' : String(unreadCount);
  if (state.notifOpen && notifs.length) {
    openedNotifSigs = notifs.map(n => n.sig);
  }

  userBox.innerHTML = `
    <div class="notif-wrap">
      <button type="button" id="notif-btn" class="notif-btn ${state.notifOpen ? 'on' : ''}" onclick="toggleNotifDropdown(event)" title="Notifications${unreadCount ? ` (${unreadCount} new)` : ''}" aria-label="Notifications" aria-expanded="${state.notifOpen ? 'true' : 'false'}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>
        ${unreadCount > 0 ? `<span class="notif-badge">${badgeText}</span>` : ''}
      </button>

      ${state.notifOpen ? `
        <div class="notif-popover" role="dialog" aria-label="Brief Notifications" onclick="event.stopPropagation()">
          <div class="notif-head">
            <div>
              <b>Notifications</b>
              <small style="display:block; opacity:0.75; font-size:11px;">${unreadCount ? `${unreadCount} active update(s) (removed once viewed)` : 'No unseen updates'}</small>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn sm w" onclick="refreshNotifications(event)">Refresh</button>
              ${unreadCount > 0 ? '<button type="button" class="btn sm c" onclick="markAllNotifsRead(event)">Clear All</button>' : ''}
            </div>
          </div>

          <div class="notif-list">
            ${notifs.length ? notifs.map(n => `
              <button type="button" class="notif-item unread" data-sig="${escapeHtml(n.sig)}" data-portal="${escapeHtml(n.portalTarget)}" data-tab="${escapeHtml(n.adminTabTarget)}" onclick="handleNotifItemClick(this)">
                <div class="notif-item-top">
                  <span class="status-pill ${escapeHtml(n.statusClass)}" style="font-size:10px; padding:2px 9px;">${escapeHtml(n.status)}</span>
                  <span class="notif-unread-dot" aria-label="Unread"></span>
                </div>
                <div class="notif-item-title">${escapeHtml(n.title)}</div>
                <div class="notif-item-msg">${escapeHtml(n.message)}</div>
                <small class="notif-item-meta">${escapeHtml(n.meta)}</small>
              </button>
            `).join('') : `
              <div style="text-align:center; padding:24px 12px; opacity:0.75; font-size:13px;">
                No unseen updates.<br>Notifications are cleared automatically after you view them.
              </div>
            `}
          </div>
        </div>
      ` : ''}
    </div>

    <button type="button" class="profile-avatar-btn ${activePortalTab === 'profile' ? 'on' : ''}" onclick="navigatePortal('profile')" title="${escapeHtml(state.currentUser.name)}" aria-label="Account Settings">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    </button>
    <button class="btn sm w" onclick="logout()">Sign Out</button>
  `;
}

function toggleNotifDropdown(e) {
  e?.stopPropagation?.();
  if (state.notifOpen) {
    flushViewedNotifs();
    state.notifOpen = false;
  } else {
    state.notifOpen = true;
  }
  renderUserActions(location.hash === '#/portal' ? state.portalView : '');
}

function markAllNotifsRead(e) {
  e?.stopPropagation?.();
  const seen = getSeenNotifSet();
  for (const n of getUserNotifications()) {
    seen.add(n.sig);
  }
  saveSeenNotifSet(seen);
  openedNotifSigs = [];
  renderUserActions(location.hash === '#/portal' ? state.portalView : '');
}

async function refreshNotifications(e) {
  e?.stopPropagation?.();
  await loadProtectedData();
  renderUserActions(location.hash === '#/portal' ? state.portalView : '');
  showToast('Notifications refreshed.');
}

function handleNotifItemClick(btn) {
  const sig = btn?.dataset?.sig || '';
  const portalTarget = btn?.dataset?.portal || 'user';
  const adminTabTarget = btn?.dataset?.tab || 'briefs';

  if (sig) {
    const seen = getSeenNotifSet();
    seen.add(sig);
    saveSeenNotifSet(seen);
    openedNotifSigs = openedNotifSigs.filter(s => s !== sig);
  }
  if (portalTarget === 'admin') {
    state.adminTab = adminTabTarget;
  }
  state.notifOpen = false;
  navigatePortal(portalTarget);
}

function syncCustomSelectUI(selectEl) {
  if (!selectEl?.closest) return;
  const wrap = selectEl.closest('.csel-wrap');
  if (!wrap) return;
  const labelEl = wrap.querySelector('.csel-label');
  const selectedOpt =
    Array.from(selectEl.options || []).find(o => o.value === selectEl.value) ||
    selectEl.options?.[selectEl.selectedIndex] ||
    selectEl.options?.[0];
  if (labelEl) {
    labelEl.textContent = selectedOpt ? selectedOpt.textContent.trim() : '';
  }
  const optBtns = wrap.querySelectorAll('.csel-opt');
  for (const btn of optBtns) {
    const isSelected = btn.getAttribute('data-value') === String(selectEl.value);
    btn.classList.toggle('selected', isSelected);
    btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
  }
}

function closeAllCustomSelects(exceptWrap = null) {
  if (typeof document === 'undefined' || !document.querySelectorAll) return;
  for (const openWrap of document.querySelectorAll('.csel-wrap.open')) {
    if (exceptWrap && openWrap === exceptWrap) continue;
    openWrap.classList.remove('open', 'flip-up');
    const trig = openWrap.querySelector('.csel-trigger');
    if (trig) trig.setAttribute('aria-expanded', 'false');
  }
}

function enhanceCustomSelects(root = document) {
  if (!root?.querySelectorAll || typeof document.createElement !== 'function') return;
  const selects = Array.from(root.querySelectorAll('select'));
  for (const selectEl of selects) {
    if (selectEl.classList?.contains('csel-enhanced') || selectEl.closest?.('.csel-wrap')) {
      syncCustomSelectUI(selectEl);
      continue;
    }

    const parent = selectEl.parentNode;
    if (!parent) continue;

    const wrap = document.createElement('div');
    wrap.className = selectEl.classList?.contains('brief-decision-select')
      ? 'csel-wrap csel-compact'
      : 'csel-wrap';

    parent.insertBefore(wrap, selectEl);
    wrap.appendChild(selectEl);
    selectEl.classList.add('csel-enhanced', 'csel-native');
    selectEl.tabIndex = -1;
    selectEl.setAttribute('aria-hidden', 'true');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'csel-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    if (selectEl.getAttribute('aria-label')) {
      trigger.setAttribute('aria-label', selectEl.getAttribute('aria-label'));
    }

    const labelSpan = document.createElement('span');
    labelSpan.className = 'csel-label';
    trigger.appendChild(labelSpan);

    const chevWrap = document.createElement('span');
    chevWrap.className = 'csel-chevron';
    chevWrap.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
    trigger.appendChild(chevWrap);

    const menu = document.createElement('div');
    menu.className = 'csel-menu';
    menu.setAttribute('role', 'listbox');

    const opts = Array.from(selectEl.options || []);
    for (const opt of opts) {
      const optBtn = document.createElement('button');
      optBtn.type = 'button';
      optBtn.className = 'csel-opt';
      optBtn.setAttribute('role', 'option');
      optBtn.setAttribute('data-value', opt.value);

      const textSpan = document.createElement('span');
      textSpan.textContent = opt.textContent.trim();
      optBtn.appendChild(textSpan);

      const checkSpan = document.createElement('span');
      checkSpan.className = 'csel-check';
      checkSpan.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
      optBtn.appendChild(checkSpan);

      optBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectEl.value = opt.value;
        syncCustomSelectUI(selectEl);
        saveDraftField(selectEl.id, selectEl.value);
        closeAllCustomSelects();
        if (typeof Event === 'function') {
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (typeof selectEl.onchange === 'function') {
          selectEl.onchange.call(selectEl, { target: selectEl });
        }
        trigger.focus?.();
      });

      menu.appendChild(optBtn);
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('open');
      closeAllCustomSelects(willOpen ? wrap : null);
      if (willOpen) {
        wrap.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        if (typeof trigger.getBoundingClientRect === 'function' && typeof window !== 'undefined') {
          const rect = trigger.getBoundingClientRect();
          const spaceBelow = (window.innerHeight || 800) - rect.bottom;
          const spaceAbove = rect.top;
          if (spaceBelow < 220 && spaceAbove > spaceBelow) {
            wrap.classList.add('flip-up');
          } else {
            wrap.classList.remove('flip-up');
          }
        }
      } else {
        wrap.classList.remove('open', 'flip-up');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!wrap.classList.contains('open')) {
          trigger.click();
        }
        const firstSel = menu.querySelector('.csel-opt.selected') || menu.querySelector('.csel-opt');
        firstSel?.focus?.();
      }
    });

    menu.addEventListener('keydown', (e) => {
      const items = Array.from(menu.querySelectorAll('.csel-opt'));
      const curIdx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[(curIdx + 1) % items.length]?.focus?.();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[(curIdx - 1 + items.length) % items.length]?.focus?.();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeAllCustomSelects();
        trigger.focus?.();
      }
    });

    wrap.appendChild(trigger);
    wrap.appendChild(menu);
    syncCustomSelectUI(selectEl);
  }
}

function recoverFromAppError() {
  state.appError = '';
  state.notifOpen = false;
  location.hash = '#/home';
  render();
}

function bindShowcaseInteractions(viewKey) {
  if (viewKey === 'home') {
    const hero = $('#hero-showcase');
    const heroGrid = $('#hero-grid');
    if (hero && heroGrid) {
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
        heroGrid.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      hero.addEventListener('mouseleave', () => {
        heroGrid.style.transform = 'translate(0px, 0px)';
      });
    }

    const logoCard = $('#hero-logo-card');
    if (logoCard) {
      logoCard.addEventListener('click', () => {
        logoCard.classList.toggle('snapped');
      });
    }

    const readout = $('#cap-readout');
    const capButtons = app.querySelectorAll('.cap-tag');
    capButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasOn = btn.classList.contains('on');
        capButtons.forEach((b) => b.classList.remove('on'));
        if (!wasOn) {
          btn.classList.add('on');
          if (readout) readout.textContent = btn.dataset.cap || '';
        } else if (readout) {
          readout.textContent = 'Tap any discipline above to preview our core focus.';
        }
      });
    });
  }

  app.querySelectorAll('.showcase-interactive').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button, input, select, textarea, summary')) return;
      card.classList.toggle('is-active');
    });
  });

  app.querySelectorAll('[data-curr-card]').forEach((currCard) => {
    const currPill = currCard.querySelector('.g-curr-pill');
    if (!currPill) return;
    const labels = ['\u20B9 INR \u2194 $ USD', '\u20B9 INR \u00B7 India', '$ USD \u00B7 Global'];
    let labelIdx = 0;
    const cycleCurr = () => {
      labelIdx = (labelIdx + 1) % labels.length;
      currPill.textContent = labels[labelIdx];
    };
    currCard.addEventListener('mouseenter', cycleCurr);
    currCard.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      cycleCurr();
    });
  });
}

function render() {
  if (isBrowserOffline()) {
    state.isOffline = true;
    state.notifOpen = false;
    if (modalEl?.open) modalEl.close();
    app.innerHTML = Views.offlinePage();
    const navOffline = $('#navbar');
    if (navOffline) {
      navOffline.innerHTML = '<span class="nav-link" style="opacity:0.6; cursor:not-allowed;">Navigation disabled offline</span>';
    }
    const userBoxOffline = $('#user-status');
    if (userBoxOffline) {
      userBoxOffline.innerHTML = '<span class="badge" style="color:var(--red);">Offline</span>';
    }
    const footerOffline = $('footer');
    if (footerOffline?.style) {
      footerOffline.style.pointerEvents = 'none';
      footerOffline.style.opacity = '0.55';
    }
    updateThemeIcon();
    updateFooterContact();
    return;
  }

  const footerOnline = $('footer');
  if (footerOnline?.style) {
    footerOnline.style.pointerEvents = '';
    footerOnline.style.opacity = '';
  }

  const callbackPending = isAuthCallbackUrl();
  const { route, params } = getHashInfo();
  const validRoutes = ['home', 'services', 'about', 'contact', 'login', 'portal', 'reset-password'];
  let viewKey = validRoutes.includes(route) ? route : 'notFound';

  if (state.appError) {
    viewKey = 'error';
  } else if (state.passwordRecoveryPending) {
    viewKey = 'resetPassword';
  } else if (callbackPending && !validRoutes.includes(route)) {
    viewKey = 'home';
  } else if (!location.hash || location.hash === '#' || location.hash === '#/') {
    viewKey = 'home';
    replaceHashSilently('#/home');
  } else if (route === 'reset-password') {
    viewKey = 'resetPassword';
  } else if (!validRoutes.includes(route)) {
    viewKey = 'notFound';
  }

  if (viewKey === 'portal' && !state.currentUser) {
    if (state.authInitializing) {
      app.innerHTML = '<div class="glass-panel" style="max-width:440px; margin:64px auto; text-align:center;"><p style="margin:0;">Restoring your workspace session...</p></div>';
      updateThemeIcon();
      updateFooterContact();
      return;
    }
    viewKey = 'login';
    replaceHashSilently('#/login');
  } else if (viewKey === 'login' && state.currentUser && !state.passwordRecoveryPending) {
    viewKey = 'portal';
    if (!state.portalView) {
      state.portalView = state.currentUser.role === 'admin' ? 'admin' : 'user';
    }
    replaceHashSilently('#/portal');
  }

  let activePortalTab = '';
  let contentHtml = '';
  try {
    if (viewKey === 'error') {
      contentHtml = Views.errorPage(state.appError);
    } else if (viewKey === 'notFound') {
      contentHtml = Views.notFound();
    } else if (viewKey === 'contact') {
      contentHtml = Views.contact(params);
    } else if (viewKey === 'portal') {
      const isAdmin = state.currentUser.role === 'admin';
      if (state.portalView === 'profile') {
        activePortalTab = 'profile';
        contentHtml = Views.profile();
      } else if (state.portalView === 'admin' && isAdmin) {
        activePortalTab = 'admin';
        contentHtml = Views.admin();
      } else if (isAdmin && (!canSwitchViews() || !state.portalView)) {
        activePortalTab = 'admin';
        state.portalView = 'admin';
        contentHtml = Views.admin();
      } else {
        activePortalTab = 'user';
        state.portalView = 'user';
        contentHtml = Views.user();
      }
    } else {
      contentHtml = Views[viewKey]();
    }
  } catch (err) {
    debugWarn('Render error:', err);
    contentHtml = Views.errorPage(IS_LOCAL_DEV ? (err?.message || 'Unexpected view error.') : '');
  }

  const prevScrollY = typeof window !== 'undefined' ? (window.scrollY || 0) : 0;

  app.innerHTML = contentHtml;
  restoreFormDrafts();
  enhanceCustomSelects(app);
  if (['home', 'about', 'services', 'contact'].includes(viewKey)) {
    bindShowcaseInteractions(viewKey);
  }

  const nav = $('#navbar');
  if (nav) {
    let navLinksHtml = `
      <a href="#/home" class="nav-link ${viewKey === 'home' ? 'on' : ''}">Showcase</a>
      <a href="#/services" class="nav-link ${viewKey === 'services' ? 'on' : ''}">Services &amp; Pricing</a>
      <a href="#/about" class="nav-link ${viewKey === 'about' ? 'on' : ''}">About &amp; FAQ</a>
      <a href="#/contact" class="nav-link ${viewKey === 'contact' ? 'on' : ''}">Contact</a>
    `;

    if (state.currentUser && state.currentUser.role === 'user') {
      navLinksHtml += `
        <button type="button" class="nav-link nav-btn ${activePortalTab === 'user' ? 'on' : ''}" style="color:var(--red); font-weight:700;" onclick="navigatePortal('user')">My Briefs</button>
      `;
    }

    if (state.currentUser && state.currentUser.role === 'admin') {
      if (canSwitchViews()) {
        navLinksHtml += `
          <button type="button" class="nav-link nav-btn ${activePortalTab === 'user' ? 'on' : ''}" onclick="navigatePortal('user')">Client View</button>
        `;
      }
      navLinksHtml += `
        <button type="button" class="nav-link nav-btn ${activePortalTab === 'admin' ? 'on' : ''}" style="color:var(--red); font-weight:700;" onclick="navigatePortal('admin')">Admin Dashboard</button>
      `;
    }

    nav.innerHTML = navLinksHtml;
  }

  renderUserActions(activePortalTab);

  updateThemeIcon();
  updateFooterContact();
  updatePageSeoMeta(viewKey, activePortalTab);
  const nextRouteKey = `${viewKey}:${activePortalTab}`;
  if (render.lastRouteKey !== nextRouteKey) {
    render.lastRouteKey = nextRouteKey;
    window.scrollTo(0, 0);
  } else if (prevScrollY > 0) {
    window.scrollTo(0, prevScrollY);
  }
}

const ROUTE_SEO_META = {
  home: {
    title: 'The Hype Social | Digital Marketing Agency in Surat, Gujarat',
    description: 'The Hype Social is a creative and performance digital marketing agency in Surat, Gujarat offering social media management, Reels content, Meta Ads, branding & SEO.',
    robots: 'index, follow'
  },
  services: {
    title: 'Services & Pricing | The Hype Social — Surat, Gujarat',
    description: 'Explore transparent monthly and project packages for Social Media Management, Content Creation, Creative Designing, Meta Ads, Branding & SEO starting at ₹4,000/month.',
    robots: 'index, follow'
  },
  about: {
    title: 'About & FAQ | The Hype Social Digital Marketing Studio',
    description: 'Learn how The Hype Social works with Indian and global brands through focused 2–6 week creative & growth sprints, clear INR/USD pricing, and live brief tracking.',
    robots: 'index, follow'
  },
  contact: {
    title: 'Contact & Project Inquiry | The Hype Social (Surat, Gujarat)',
    description: 'Start a campaign or request a custom marketing retainer from The Hype Social studio in Vesu, Surat, Gujarat. Replies within one business day.',
    robots: 'index, follow'
  },
  login: {
    title: 'Client Sign In & Portal | The Hype Social',
    description: 'Sign in or create your free Client Portal account to submit project briefs and track campaign approvals with The Hype Social.',
    robots: 'noindex, nofollow'
  },
  portal: {
    title: 'Workspace Portal | The Hype Social',
    description: 'Manage your marketing briefs, deliverables, and campaign updates in The Hype Social Workspace Portal.',
    robots: 'noindex, nofollow'
  },
  resetPassword: {
    title: 'Reset Password | The Hype Social',
    description: 'Complete your account password reset for The Hype Social Client Portal.',
    robots: 'noindex, nofollow'
  },
  notFound: {
    title: 'Page Not Found | The Hype Social',
    description: 'The requested page could not be found on The Hype Social.',
    robots: 'noindex, nofollow'
  },
  error: {
    title: 'Temporary Error | The Hype Social',
    description: 'Temporary connection or application notice on The Hype Social.',
    robots: 'noindex, nofollow'
  }
};

function updatePageSeoMeta(viewKey, activePortalTab) {
  let meta = ROUTE_SEO_META[viewKey] || ROUTE_SEO_META.home;
  if (viewKey === 'portal' && activePortalTab === 'admin') {
    meta = {
      title: 'Agency Admin Panel | The Hype Social',
      description: meta.description,
      robots: 'noindex, nofollow'
    };
  }
  document.title = meta.title;

  const setMetaContent = (selector, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute('content', value);
  };
  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[name="robots"]', meta.robots);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
}

function updateFooterContact() {
  const cfg = state.siteSettings || DEFAULT_CONTACT_SETTINGS;
  const emailLink = $('#footer-contact-email');
  const emailText = $('#footer-contact-email-text');
  if (emailLink && emailText) {
    emailLink.href = `mailto:${cfg.contact_email}`;
    emailText.textContent = cfg.contact_email;
  }

  const phoneLink = $('#footer-contact-phone');
  const phoneText = $('#footer-contact-phone-text');
  if (phoneLink && phoneText) {
    phoneLink.href = formatTelHref(cfg.contact_phone);
    phoneText.textContent = cfg.contact_phone;
  }

  const addrText = $('#footer-contact-address-text');
  if (addrText) {
    addrText.textContent = cfg.contact_address;
  }

  const socialMap = [
    ['#footer-social-ig', cfg.instagram_url, 'https://instagram.com'],
    ['#footer-social-fb', cfg.facebook_url, 'https://facebook.com'],
    ['#footer-social-wa', cfg.whatsapp_url, 'https://whatsapp.com']
  ];
  for (const [sel, val, fallback] of socialMap) {
    const el = $(sel);
    if (el) el.href = sanitizeExternalUrl(val, fallback);
  }
}

// ==============================================================================
// 6. INTERACTION & SUPABASE CRUD HANDLERS
// ==============================================================================
function setCurrencyMode(mode) {
  state.currencyMode = mode;
  render();
}

function switchAdminTab(tab) {
  state.adminTab = tab;
  state.editingBriefStatusId = null;
  saveSessionNavState();
  render();
}

function toggleAuthTab(tab) {
  state.authTab = tab;
  state.authNotice = '';
  state.resetSentEmail = '';
  render();
}

function openForgotPasswordTab() {
  const typedEmail = sanitizeEmailInput($('#auth-email')?.value || readDraftField('auth-email') || '');
  state.forgotPrefillEmail = isValidEmail(typedEmail) ? typedEmail : '';
  state.authTab = 'forgot';
  state.authNotice = '';
  state.resetSentEmail = '';
  render();
}

function getGmailInboxUrl(email) {
  const cleanEmail = sanitizeEmailInput(email);
  return `https://mail.google.com/mail/u/?authuser=${encodeURIComponent(cleanEmail)}`;
}

async function handleForgotPassword(e) {
  e.preventDefault();
  if (!requireOnlineConnection()) return;
  const ready = await ensureSupabaseReady();
  if (!ready) {
    state.authNotice = 'Unable to load authentication service. Please refresh the page and check your internet connection.';
    render();
    return;
  }

  const waitSec = getRateLimitWaitSeconds('forgot', 3, 120000);
  if (waitSec > 0) {
    state.authNotice = `Please wait ${waitSec} seconds before requesting another password reset email.`;
    render();
    return;
  }

  const emailEl = $('#forgot-email');
  const email = sanitizeEmailInput(emailEl?.value);
  if (emailEl) emailEl.value = email;
  if (!isValidEmail(email)) {
    state.forgotPrefillEmail = email;
    state.authNotice = 'Please enter a valid Gmail / email address (for example: name@gmail.com).';
    render();
    return;
  }

  const btn = $('#forgot-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Sending Reset Link...';
  }

  try {
    const redirectTo = window.location.origin;
    let { error } = await state.supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error && String(error.message || '').toLowerCase().includes('redirect')) {
      const retry = await state.supabase.auth.resetPasswordForEmail(email);
      error = retry.error;
    }
    recordRateHit('forgot', 3, 120000, 60000);

    if (error) {
      const errLower = String(error.message || '').toLowerCase();
      if (errLower.includes('invalid') && errLower.includes('email')) {
        state.authNotice = 'Please enter a valid Gmail address (check spelling or extra spaces).';
      } else {
        state.authNotice = getSafeUserError(error, 'Could not send reset email right now. Please try again in a minute.');
      }
      render();
      return;
    }

    state.authNotice = '';
    state.resetSentEmail = email;
    const gmailUrl = getGmailInboxUrl(email);
    showToast(`Reset link sent to ${email}! Redirecting to Gmail...`);
    render();

    if (email.endsWith('@gmail.com') || email.endsWith('@googlemail.com')) {
      setTimeout(() => {
        if (window.location?.assign) {
          window.location.assign(gmailUrl);
        }
      }, 1100);
    }
  } catch (err) {
    state.authNotice = getSafeUserError(err, 'Unable to send reset link. Please check your connection.');
    render();
  } finally {
    const activeBtn = $('#forgot-btn');
    if (activeBtn) {
      activeBtn.disabled = false;
      activeBtn.textContent = 'Send Reset Link & Open Gmail →';
    }
  }
}

async function handleResetPasswordSubmit(e) {
  e.preventDefault();
  if (!requireOnlineConnection()) return;
  if (!state.supabase || !state.currentUser) return;

  const newPass = $('#reset-pass')?.value || '';
  const confirmPass = $('#reset-pass-confirm')?.value || '';
  if (newPass.length < 6) {
    state.authNotice = 'Password must be at least 6 characters.';
    render();
    return;
  }
  if (newPass !== confirmPass) {
    state.authNotice = 'Passwords do not match. Please enter the same password twice.';
    render();
    return;
  }

  const btn = $('#reset-pass-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Updating Password...';
  }

  try {
    const { error } = await state.supabase.auth.updateUser({ password: newPass });
    if (error) {
      state.authNotice = getSafeUserError(error, 'Could not update password. Please try requesting a fresh reset link.');
      render();
      return;
    }

    state.passwordRecoveryPending = false;
    state.authNotice = '';
    state.resetSentEmail = '';
    await loadProtectedData();
    showToast('Password updated successfully!');
    state.portalView = state.currentUser.role === 'admin' ? 'admin' : 'user';
    saveSessionNavState();
    location.hash = '#/portal';
    render();
  } catch (err) {
    state.authNotice = getSafeUserError(err, 'Password update failed. Please try again.');
    render();
  } finally {
    const activeBtn = $('#reset-pass-btn');
    if (activeBtn) {
      activeBtn.disabled = false;
      activeBtn.textContent = 'Update Password & Continue';
    }
  }
}

function isCustomPlanValue(val) {
  return val === 'Custom Plan' || val === 'Custom Scope';
}

function toggleBriefPlanFields(serviceVal) {
  const isCustom = isCustomPlanValue(serviceVal);
  const stdWrap = $('#bf-standard-fields');
  const custWrap = $('#bf-custom-fields');
  const budInput = $('#bf-budget');
  const delivInput = $('#bf-deliv');
  const custBudget = $('#bf-custom-budget');
  const custDesc = $('#bf-custom-desc');

  if (stdWrap) stdWrap.hidden = isCustom;
  if (custWrap) custWrap.hidden = !isCustom;
  if (budInput) budInput.required = !isCustom;
  if (delivInput) delivInput.required = !isCustom;
  if (custBudget) custBudget.required = isCustom;
  if (custDesc) custDesc.required = isCustom;
}

function selectServiceFromButton(btn) {
  const title = btn?.dataset?.serviceTitle || '';
  const budget = btn?.dataset?.serviceBudget || '';
  selectServiceForBrief(title, budget);
}

function selectServiceForBrief(title, budget) {
  state.preselectedService = title;
  if (state.currentUser) {
    state.portalView = (state.currentUser.role === 'admin' && !canSwitchViews()) ? 'admin' : 'user';
  }
  setTimeout(() => {
    const srvSelect = $('#bf-service');
    const budInput = $('#bf-budget');
    if (srvSelect) {
      srvSelect.value = title;
      syncCustomSelectUI(srvSelect);
      toggleBriefPlanFields(srvSelect.value);
    }
    if (budInput && budget) budInput.value = budget;
  }, 80);
}

function handleServiceSelectChange(sel) {
  const selectedOpt = sel.options[sel.selectedIndex];
  const budget = selectedOpt?.getAttribute('data-budget');
  const budInput = $('#bf-budget');
  if (budInput && budget !== null) budInput.value = budget;
  toggleBriefPlanFields(sel.value);
}

async function handleContactSubmit(e) {
  e.preventDefault();
  if (!requireOnlineConnection()) return;
  const ready = await ensureSupabaseReady();
  if (!ready) {
    showToast('Unable to reach database right now. Please refresh and try again.');
    return;
  }

  const waitSec = getRateLimitWaitSeconds('contact', 1, 30000);
  if (waitSec > 0) {
    showToast(`Please wait ${waitSec}s before sending another inquiry.`);
    return;
  }

  const btn = $('#ct-submit-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Sending...';
  }

  const payload = {
    name: sanitizeInputText($('#ct-name').value, 120),
    email: sanitizeInputText($('#ct-email').value, 160).toLowerCase(),
    phone: sanitizeInputText($('#ct-phone').value, 30),
    service_interest: sanitizeInputText($('#ct-service').value, 160),
    subject: sanitizeInputText($('#ct-subject').value, 180),
    message: sanitizeInputText($('#ct-message').value, 3000)
  };

  if (!payload.name || !isValidEmail(payload.email) || !payload.subject || !payload.message) {
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Send Inquiry';
    }
    showToast('Please enter valid contact details and a valid email address.');
    return;
  }

  const { error } = await state.supabase.from('contact_messages').insert([payload]);

  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Send Inquiry';
  }

  if (error) {
    showToast(getSafeUserError(error, 'Failed to send inquiry. Please try again.'));
    return;
  }

  recordRateHit('contact', 1, 30000);
  clearDraftFields('ct-');
  state.contactSubmitted = true;
  showToast('Inquiry sent! We will contact you shortly.');
  render();
}

async function handleLogin(e) {
  e.preventDefault();
  if (!requireOnlineConnection()) return;
  const ready = await ensureSupabaseReady();
  if (!ready) {
    state.authNotice = 'Unable to load authentication service. Please refresh the page and check your internet connection.';
    render();
    return;
  }

  const waitSec = getRateLimitWaitSeconds('login', 5, 120000);
  if (waitSec > 0) {
    state.authNotice = `Too many failed sign-in attempts. Please wait ${waitSec} seconds before trying again.`;
    render();
    return;
  }

  const btn = $('#login-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Signing In...';
  }

  state.authBusy = true;
  try {
    const email = sanitizeInputText($('#auth-email').value, 160).toLowerCase();
    const password = $('#auth-pass').value;
    if (!isValidEmail(email) || !password) {
      state.authNotice = 'Please enter a valid email address and password.';
      render();
      return;
    }

    const { data, error } = await state.supabase.auth.signInWithPassword({ email, password });
    if (error) {
      recordRateHit('login', 5, 120000, 60000);
      const lower = (error.message || '').toLowerCase();
      if (lower.includes('email not confirmed')) {
        state.authNotice = 'Your email is not confirmed yet. Please click the confirmation link in your inbox.';
      } else if (lower.includes('invalid login credentials')) {
        state.authNotice = 'Invalid email or password. If you originally signed up with Google, click "Continue with Google" below.';
      } else {
        state.authNotice = getSafeUserError(error, 'Sign-in failed. Please verify your credentials and try again.');
      }
      render();
      return;
    }

    clearRateEntry('login');
    state.authNotice = '';
    await syncUserProfile(data.user);
    if (!state.currentUser) {
      render();
      return;
    }
    await loadProtectedData();
    showToast(`Welcome, ${state.currentUser.name}!`);
    state.portalView = state.currentUser.role === 'admin' ? 'admin' : 'user';
    location.hash = '#/portal';
    render();
  } catch (err) {
    state.authNotice = getSafeUserError(err, 'Unable to reach authentication service. Please check your connection.');
    render();
  } finally {
    state.authBusy = false;
    const activeBtn = $('#login-btn');
    if (activeBtn) {
      activeBtn.disabled = false;
      activeBtn.textContent = 'Sign In';
    }
  }
}

async function handleRegister(e) {
  e.preventDefault();
  if (!requireOnlineConnection()) return;
  const ready = await ensureSupabaseReady();
  if (!ready) {
    state.authNotice = 'Unable to load authentication service. Please refresh the page and check your internet connection.';
    render();
    return;
  }

  const waitSec = getRateLimitWaitSeconds('register', 2, 60000);
  if (waitSec > 0) {
    state.authNotice = `Please wait ${waitSec} seconds before creating another account.`;
    render();
    return;
  }

  const btn = $('#reg-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Creating Account...';
  }

  state.authBusy = true;
  try {
    const name = sanitizeInputText($('#reg-name').value, 120);
    const company = sanitizeInputText($('#reg-co').value, 150);
    const businessDescription = sanitizeInputText($('#reg-biz-desc').value, 600);
    const email = sanitizeInputText($('#reg-email').value, 160).toLowerCase();
    const password = $('#reg-pass').value;

    if (!name || !company || !isValidEmail(email) || String(password || '').length < 6) {
      state.authNotice = 'Please complete all fields cleanly with a valid email and a password of at least 6 characters.';
      render();
      return;
    }

    const { data, error } = await state.supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, company, business_description: businessDescription }
      }
    });

    if (error) {
      recordRateHit('register', 2, 60000, 30000);
      const lower = (error.message || '').toLowerCase();
      state.authNotice = lower.includes('rate limit')
        ? 'Email verification rate limit reached. Please wait a few minutes before retrying.'
        : getSafeUserError(error, 'Account creation failed. Please check your inputs and try again.');
      render();
      return;
    }

    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      state.authTab = 'login';
      state.authNotice = 'An account with this email already exists. Please sign in instead.';
      render();
      return;
    }

    recordRateHit('register', 2, 60000, 30000);
    if (data.session?.user) {
      state.authNotice = '';
      await syncUserProfile(data.session.user);
      if (!state.currentUser) {
        render();
        return;
      }
      await loadProtectedData();
      showToast('Client account created!');
      state.portalView = 'user';
      location.hash = '#/portal';
      render();
    } else {
      state.authTab = 'login';
      state.authNotice = 'Account created! Please check your email inbox to confirm your address before signing in.';
      render();
    }
  } catch (err) {
    state.authNotice = getSafeUserError(err, 'Unable to reach authentication service. Please check your connection.');
    render();
  } finally {
    state.authBusy = false;
    const activeBtn = $('#reg-btn');
    if (activeBtn) {
      activeBtn.disabled = false;
      activeBtn.textContent = 'Create Account';
    }
  }
}

async function handleOAuthLogin(provider) {
  if (!requireOnlineConnection()) return;
  if (provider !== 'google') {
    state.authNotice = 'Only Google Sign In is enabled.';
    render();
    return;
  }
  const ready = await ensureSupabaseReady();
  if (!ready) {
    state.authNotice = 'Unable to load Google Sign In right now. Please refresh the page and try again.';
    render();
    return;
  }

  const label = 'Google';

  if (state.supabaseUrl && state.supabaseAnonKey) {
    try {
      const res = await fetch(`${state.supabaseUrl}/auth/v1/settings`, {
        headers: { apikey: state.supabaseAnonKey }
      });
      if (res.ok) {
        const settings = await res.json();
        if (settings?.external && settings.external[provider] === false) {
          state.authNotice = `${label} login is not turned on yet in Supabase. Go to Supabase -> Authentication -> Providers -> ${label} to add your OAuth Client ID & Secret, or use Email Sign In / Sign Up above.`;
          render();
          return;
        }
      }
    } catch (err) {
      debugWarn('OAuth precheck failed:', err);
    }
  }

  const { error } = await state.supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: window.location.origin
    }
  });

  if (error) {
    const msg = (error.message || '').toLowerCase();
    state.authNotice = msg.includes('not enabled') || msg.includes('unsupported provider')
      ? `${label} login is not currently enabled.`
      : getSafeUserError(error, 'Unable to start Google Sign In right now.');
    render();
  }
}

function openEditProfileModal() {
  if (!state.currentUser) return;
  modalEl.innerHTML = `
    <h3>Edit Business Profile</h3>
    <p style="font-size:13px; opacity:0.8; margin-bottom:16px;">Keep your brand details up to date for our creative team.</p>
    <form onsubmit="handleSaveProfile(event)">
      <label>Full Name</label>
      <input id="prof-name" required maxlength="120" value="${escapeHtml(state.currentUser.name)}">
      <label>Business / Brand Name</label>
      <input id="prof-company" required maxlength="150" value="${escapeHtml(state.currentUser.company || '')}">
      <label>Business Description</label>
      <textarea id="prof-desc" rows="3" maxlength="600" placeholder="Describe your business, target market, and offerings">${escapeHtml(state.currentUser.businessDescription || '')}</textarea>
      <div style="display:flex; gap:10px; margin-top:20px;">
        <button class="btn c" type="submit">Save Profile</button>
        <button class="btn w" type="button" onclick="modalEl.close()">Cancel</button>
      </div>
    </form>
  `;
  modalEl.showModal();
  enhanceCustomSelects(modalEl);
}

async function handleSaveProfile(e, source = 'modal') {
  e.preventDefault();
  if (!requireOnlineConnection()) return;
  if (!state.supabase || !state.currentUser) return;

  const waitSec = getRateLimitWaitSeconds('profile', 1, 10000);
  if (waitSec > 0) {
    showToast(`Please wait ${waitSec}s before updating your profile again.`);
    return;
  }

  const prefix = source === 'page' ? '#page-prof' : '#prof';
  const name = sanitizeInputText($(`${prefix}-name`).value, 120);
  const company = sanitizeInputText($(`${prefix}-company`).value, 150);
  const business_description = sanitizeInputText($(`${prefix}-desc`).value, 600);

  if (!name || !company) {
    showToast('Please enter your name and business name.');
    return;
  }

  const { data: updatedProfile, error } = await state.supabase
    .from('profiles')
    .update({ name, company, business_description })
    .eq('id', state.currentUser.id)
    .select('id')
    .maybeSingle();

  if (error) {
    showToast(getSafeUserError(error, 'Could not update profile. Please try again.'));
    return;
  }

  if (!updatedProfile) {
    await state.supabase.from('profiles').insert([{
      id: state.currentUser.id,
      email: (state.currentUser.email || '').toLowerCase(),
      name,
      company,
      business_description,
      role: state.currentUser.role === 'admin' ? 'admin' : 'user'
    }]);
  }

  recordRateHit('profile', 1, 10000);
  clearDraftFields('page-prof-');
  state.currentUser.name = name;
  state.currentUser.company = company;
  state.currentUser.businessDescription = business_description;
  if (source !== 'page') modalEl.close();
  showToast('Business profile updated.');
  render();
}

async function logout() {
  unsubscribeProfileWatch();
  if (state.supabase) {
    try {
      await state.supabase.auth.signOut();
    } catch {
      // Ignore network signOut error and wipe local session
    }
  }
  state.currentUser = null;
  state.portalView = '';
  state.notifOpen = false;
  state.adminTab = 'briefs';
  state.preselectedService = '';
  saveSessionNavState();
  clearDraftFields(['bf-', 'page-prof-', 'srv-', 'wrk-', 'set-']);
  purgeAuthAndClientStorage();
  state.userBriefs = [];
  state.allBriefs = [];
  state.inquiries = [];
  state.clients = [];
  if (modalEl?.open) modalEl.close();
  showToast('Signed out successfully.');
  location.hash = '#/home';
  render();
}

async function handleCreateBrief(e) {
  e.preventDefault();
  if (!requireOnlineConnection()) return;
  if (!state.supabase || !state.currentUser) return;

  const waitSec = getRateLimitWaitSeconds('brief', 1, 15000);
  if (waitSec > 0) {
    showToast(`Please wait ${waitSec}s before submitting another brief.`);
    return;
  }

  const serviceVal = sanitizeInputText($('#bf-service').value, 180);
  const isCustom = isCustomPlanValue(serviceVal);
  const matchedService = !isCustom ? state.services.find(s => s.title === serviceVal) : null;
  const budgetVal = isCustom
    ? sanitizeInputText($('#bf-custom-budget')?.value, 100)
    : (matchedService ? getServiceBudgetLabel(matchedService) : sanitizeInputText($('#bf-budget')?.value, 100));
  const delivVal = isCustom
    ? sanitizeInputText($('#bf-custom-desc')?.value, 3000)
    : sanitizeInputText($('#bf-deliv')?.value, 3000);
  const titleVal = sanitizeInputText($('#bf-title').value, 200);

  if (!titleVal || !budgetVal || !delivVal) {
    showToast(isCustom ? 'Please enter campaign title, expected budget, and description for your custom plan.' : 'Please complete all brief fields.');
    return;
  }

  const formattedDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const payload = {
    user_id: state.currentUser.id,
    user_name: sanitizeInputText(state.currentUser.name, 120),
    user_email: sanitizeInputText(state.currentUser.email, 160),
    company: sanitizeInputText(state.currentUser.company || 'Client Brand', 150),
    title: titleVal,
    service: serviceVal,
    budget: budgetVal,
    deliverables: delivVal,
    date_formatted: formattedDate
  };

  const { data, error } = await state.supabase.from('briefs').insert([payload]).select().single();
  if (error) {
    showToast(getSafeUserError(error, 'Could not submit brief. Please try again.'));
    return;
  }

  recordRateHit('brief', 1, 15000);
  clearDraftFields('bf-');
  state.preselectedService = '';
  state.userBriefs.unshift(data);
  if (state.currentUser.role === 'admin') state.allBriefs.unshift(data);
  showToast('Project brief submitted!');
  render();
}

function openEditModal(briefId) {
  const brief = state.userBriefs.find(b => b.id === briefId);
  if (!brief) return;

  modalEl.innerHTML = `
    <h3>Edit Project Brief</h3>
    <p style="font-size:13px; opacity:0.8; margin-bottom:16px;">Modify your project title or deliverables scope.</p>
    <form onsubmit="handleSaveEditBrief(event, ${Number(brief.id)})">
      <label>Campaign Title</label>
      <input id="edit-title" required maxlength="200" value="${escapeHtml(brief.title)}">
      <label>Deliverables Scope</label>
      <textarea id="edit-deliv" rows="3" required maxlength="3000">${escapeHtml(brief.deliverables)}</textarea>
      <div style="display:flex; gap:10px; margin-top:20px;">
        <button class="btn c" type="submit">Save Changes</button>
        <button class="btn w" type="button" onclick="modalEl.close()">Cancel</button>
      </div>
    </form>
  `;
  modalEl.showModal();
  enhanceCustomSelects(modalEl);
}

async function handleSaveEditBrief(e, id) {
  e.preventDefault();
  if (!state.supabase) return;

  const title = sanitizeInputText($('#edit-title').value, 200);
  const deliverables = sanitizeInputText($('#edit-deliv').value, 3000);
  if (!title || !deliverables) {
    showToast('Please complete title and deliverables.');
    return;
  }

  const { data, error } = await state.supabase
    .from('briefs')
    .update({ title, deliverables })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    showToast(getSafeUserError(error, 'Could not update brief.'));
    return;
  }

  modalEl.close();
  const idx = state.userBriefs.findIndex(b => b.id === id);
  if (idx !== -1) state.userBriefs[idx] = data;
  const adminIdx = state.allBriefs.findIndex(b => b.id === id);
  if (adminIdx !== -1) state.allBriefs[adminIdx] = data;
  showToast('Brief updated.');
  render();
}

async function handleDeleteBrief(id) {
  const confirmed = await showCustomConfirm({
    badge: 'Cancel Brief',
    title: 'Delete Project Brief?',
    message: 'Are you sure you want to cancel and delete this submitted brief?',
    confirmText: 'Delete Brief',
    cancelText: 'Keep Brief',
    danger: true
  });
  if (!confirmed || !state.supabase) return;

  const { error } = await state.supabase.from('briefs').delete().eq('id', id);
  if (error) {
    showToast(getSafeUserError(error, 'Could not delete brief.'));
    return;
  }

  state.userBriefs = state.userBriefs.filter(b => b.id !== id);
  state.allBriefs = state.allBriefs.filter(b => b.id !== id);
  showToast('Brief deleted.');
  render();
}

function requireAdminSession() {
  return Boolean(state.supabase && state.currentUser && state.currentUser.role === 'admin');
}

function syncUpdatedBrief(data) {
  if (!data) return;
  const adminIdx = state.allBriefs.findIndex(b => b.id === data.id);
  if (adminIdx !== -1) state.allBriefs[adminIdx] = data;
  const userIdx = state.userBriefs.findIndex(b => b.id === data.id);
  if (userIdx !== -1) state.userBriefs[userIdx] = data;
}

function toggleEditBriefDecision(briefId) {
  state.editingBriefStatusId = briefId === null ? null : Number(briefId);
  render();
}

async function handleApplyBriefDecision(id) {
  const sel = $(`#decision-select-${id}`);
  const picked = sel?.value;
  if (picked !== 'Approved' && picked !== 'Rejected') return;
  await handleAdminStatus(id, picked);
}

async function handleAdminStatus(id, newStatus) {
  if (!requireAdminSession()) return;
  const noteInput = $(`#note-${id}`);
  const admin_note = noteInput ? sanitizeInputText(noteInput.value, 1000) : '';

  const { data, error } = await state.supabase
    .from('briefs')
    .update({ status: newStatus, admin_note })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    showToast(getSafeUserError(error, 'Could not update brief status.'));
    return;
  }

  state.editingBriefStatusId = null;
  syncUpdatedBrief(data);
  showToast(`Brief marked as ${newStatus}.`);
  render();
}

async function handleAdminSaveNote(id) {
  if (!requireAdminSession()) return;
  const noteInput = $(`#note-${id}`);
  const admin_note = noteInput ? sanitizeInputText(noteInput.value, 1000) : '';

  const { data, error } = await state.supabase
    .from('briefs')
    .update({ admin_note })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    showToast(getSafeUserError(error, 'Could not save director note.'));
    return;
  }

  syncUpdatedBrief(data);
  showToast('Director feedback note saved.');
  render();
}

async function handleAdminDeleteBrief(id) {
  if (!requireAdminSession()) return;
  const confirmed = await showCustomConfirm({
    badge: 'Admin Action',
    title: 'Delete Client Brief?',
    message: 'Are you sure you want to permanently remove this project brief?',
    confirmText: 'Delete Brief',
    cancelText: 'Cancel',
    danger: true
  });
  if (!confirmed) return;

  const { error } = await state.supabase.from('briefs').delete().eq('id', id);
  if (error) {
    showToast(getSafeUserError(error, 'Could not delete brief.'));
    return;
  }

  state.allBriefs = state.allBriefs.filter(b => b.id !== id);
  state.userBriefs = state.userBriefs.filter(b => b.id !== id);
  showToast('Brief deleted.');
  render();
}

function handleUpdateUserAccessFromBtn(btn) {
  const userId = btn?.dataset?.userId || '';
  const nextRole = btn?.dataset?.role === 'admin' ? 'admin' : 'user';
  const nextSwitch = btn?.dataset?.switch === '1' && nextRole === 'admin';
  handleUpdateUserAccess(userId, nextRole, nextSwitch);
}

async function handleUpdateUserAccess(userId, nextRole, nextSwitch) {
  if (!requireAdminSession() || !userId) return;
  if (userId === state.currentUser.id && nextRole !== 'admin') {
    showToast('You cannot remove your own admin role while signed in.');
    return;
  }

  const target = state.clients.find(c => c.id === userId);
  const currentAdminCount = state.clients.filter(c => c.role === 'admin').length;
  if (nextRole === 'admin' && target?.role !== 'admin' && currentAdminCount >= MAX_ADMIN_ACCOUNTS) {
    showToast(`Admin limit reached (${MAX_ADMIN_ACCOUNTS} accounts max). Revoke an existing admin first.`);
    return;
  }

  let { data, error } = await state.supabase
    .from('profiles')
    .update({ role: nextRole, can_switch_views: Boolean(nextSwitch) })
    .eq('id', userId)
    .select('id, name, company, business_description, email, role, can_switch_views, is_active, created_at')
    .maybeSingle();

  if (error && String(error.message || '').includes('is_active')) {
    const retry = await state.supabase
      .from('profiles')
      .update({ role: nextRole, can_switch_views: Boolean(nextSwitch) })
      .eq('id', userId)
      .select('id, name, company, business_description, email, role, can_switch_views, created_at')
      .maybeSingle();
    data = retry.data;
    error = retry.error;
  }

  if (error) {
    showToast(getSafeUserError(error, 'Access update failed.'));
    return;
  }

  if (!data) {
    showToast('Run the latest supabase/schema.sql in Supabase SQL Editor to enable admin user management.');
    return;
  }

  const idx = state.clients.findIndex(c => c.id === userId);
  if (idx !== -1) state.clients[idx] = data;
  if (userId === state.currentUser.id) {
    state.currentUser.role = data.role;
    state.currentUser.canSwitchViews = data.role === 'admin' && Boolean(data.can_switch_views);
  }
  showToast(`Updated ${data.email}: ${data.role}${data.role === 'admin' ? (data.can_switch_views ? ' (Client Switch ON)' : ' (Admin-Only)') : ''}.`);
  render();
}

function handleToggleUserActiveFromBtn(btn) {
  const userId = btn?.dataset?.userId || '';
  const nextActive = btn?.dataset?.active === '1';
  handleToggleUserActive(userId, nextActive);
}

async function handleToggleUserActive(userId, nextActive) {
  if (!requireAdminSession() || !userId) return;
  if (userId === state.currentUser.id && !nextActive) {
    showToast('You cannot suspend your own active session.');
    return;
  }

  const target = state.clients.find(c => c.id === userId);
  const targetEmail = target?.email || 'this user';

  const confirmed = await showCustomConfirm(
    nextActive
      ? {
          badge: 'Account Access',
          title: 'Unsuspend User?',
          message: `Restore access for ${targetEmail}? They will be able to sign in again and access their preserved briefs.`,
          confirmText: 'Unsuspend User',
          cancelText: 'Cancel',
          danger: false
        }
      : {
          badge: 'Suspend Account',
          title: 'Suspend User Account?',
          message: `Suspend ${targetEmail}? Their open device session will be signed out immediately, while all of their briefs and inquiries stay safely preserved in the database.`,
          confirmText: 'Suspend User',
          cancelText: 'Cancel',
          danger: true
        }
  );
  if (!confirmed) return;

  if (typeof state.supabase.rpc === 'function') {
    const { data: rpcData, error: rpcError } = await state.supabase.rpc('admin_suspend_user', {
      target_user_id: userId,
      suspend: !nextActive
    });

    if (!rpcError && rpcData?.ok) {
      const idx = state.clients.findIndex(c => c.id === userId);
      if (idx !== -1) {
        state.clients[idx] = {
          ...state.clients[idx],
          is_active: Boolean(nextActive),
          role: nextActive ? state.clients[idx].role : 'user',
          can_switch_views: nextActive ? state.clients[idx].can_switch_views : false
        };
      }
      showToast(
        nextActive
          ? `Unsuspended ${targetEmail}. Account access restored.`
          : `Suspended ${targetEmail}. Active sessions signed out; database records preserved.`
      );
      render();
      return;
    }
  }

  const updates = nextActive
    ? { is_active: true }
    : { is_active: false, role: 'user', can_switch_views: false };

  const { data, error } = await state.supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select('id, name, company, business_description, email, role, can_switch_views, is_active, created_at')
    .maybeSingle();

  if (error) {
    showToast(getSafeUserError(error, 'User suspension update failed.'));
    return;
  }
  if (!data) {
    showToast('Run the latest supabase/schema.sql in Supabase SQL Editor to enable user suspension.');
    return;
  }

  const idx = state.clients.findIndex(c => c.id === userId);
  if (idx !== -1) state.clients[idx] = data;
  showToast(
    nextActive
      ? `Unsuspended ${data.email}. Access restored cleanly.`
      : `Suspended ${data.email}. Active sessions signed out; database records preserved.`
  );
  render();
}

async function handleSaveSiteSettings(e) {
  e.preventDefault();
  if (!requireAdminSession()) return;

  const btn = $('#save-settings-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Saving...';
  }

  const contactEmail = sanitizeInputText($('#set-email').value, 160).toLowerCase();
  if (!isValidEmail(contactEmail)) {
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'Save Contact Settings';
    }
    showToast('Please enter a valid studio email address.');
    return;
  }

  const payload = {
    id: 1,
    contact_email: contactEmail,
    contact_phone: sanitizeInputText($('#set-phone').value, 60),
    contact_address: sanitizeInputText($('#set-address').value, 250),
    contact_hours: sanitizeInputText($('#set-hours').value, 160),
    instagram_url: sanitizeExternalUrl($('#set-ig').value, 'https://instagram.com'),
    facebook_url: sanitizeExternalUrl($('#set-fb').value, 'https://facebook.com'),
    whatsapp_url: sanitizeExternalUrl($('#set-wa').value, 'https://whatsapp.com'),
    updated_at: new Date().toISOString()
  };

  const { data, error: saveErr } = await (async () => {
    let res = await state.supabase
      .from('site_settings')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();

    if (res.error && String(res.error.message || '').toLowerCase().includes('facebook_url')) {
      const { facebook_url: _fb, ...legacyPayload } = payload;
      res = await state.supabase
        .from('site_settings')
        .upsert(legacyPayload, { onConflict: 'id' })
        .select()
        .single();
    }
    return res;
  })();

  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Save Contact Settings';
  }

  if (saveErr) {
    showToast(getSafeUserError(saveErr, 'Could not save contact settings. Please try again.'));
    return;
  }

  clearDraftFields('set-');
  state.siteSettings = { ...DEFAULT_CONTACT_SETTINGS, ...payload, ...(data || {}) };
  writePublicCache();
  updateFooterContact();
  showToast('Contact Us details updated across website and footer.');
  render();
}

async function handleInquiryStatus(id, status) {
  if (!requireAdminSession()) return;
  const { data, error } = await state.supabase
    .from('contact_messages')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    showToast(getSafeUserError(error, 'Could not update inquiry status.'));
    return;
  }

  const idx = state.inquiries.findIndex(i => i.id === id);
  if (idx !== -1) state.inquiries[idx] = data;
  showToast(`Inquiry marked as ${status}.`);
  render();
}

async function handleDeleteInquiry(id) {
  if (!requireAdminSession()) return;
  const confirmed = await showCustomConfirm({
    badge: 'Delete Inquiry',
    title: 'Delete Contact Inquiry?',
    message: 'Are you sure you want to delete this inquiry from the inbox?',
    confirmText: 'Delete Inquiry',
    cancelText: 'Cancel',
    danger: true
  });
  if (!confirmed) return;

  const { error } = await state.supabase.from('contact_messages').delete().eq('id', id);
  if (error) {
    showToast(getSafeUserError(error, 'Could not delete inquiry.'));
    return;
  }

  state.inquiries = state.inquiries.filter(i => i.id !== id);
  showToast('Inquiry deleted.');
  render();
}

function updateServiceAmountPreview(prefix = 'srv') {
  const currEl = $(`#${prefix}-currency`);
  const amtEl = $(`#${prefix}-amount`);
  const previewEl = $(`#${prefix}-amount-preview`);
  if (!currEl || !amtEl || !previewEl) return;
  const formatted = formatServiceAmount(currEl.value, amtEl.value);
  previewEl.textContent = formatted
    ? `Saved Price: ${formatted}`
    : `Preview: Auto-suffixes ${currEl.value === '$' ? '/usd' : '/rupees'}`;
}

function updateServiceDurationPreview(prefix = 'srv') {
  const numEl = $(`#${prefix}-dur-num`);
  const unitEl = $(`#${prefix}-dur-unit`);
  const previewEl = $(`#${prefix}-dur-preview`);
  if (!numEl || !unitEl || !previewEl) return;
  previewEl.textContent = `Saved Duration: ${formatServiceDuration(numEl.value, unitEl.value)}`;
}

async function handleCreateService(e) {
  e.preventDefault();
  if (!requireAdminSession()) return;

  const currency = $('#srv-currency')?.value === '$' ? '$' : '₹';
  const rawAmount = $('#srv-amount')?.value.trim() || '';
  const formattedPrice = formatServiceAmount(currency, rawAmount);
  if (!formattedPrice) {
    showToast('Please enter a valid service amount.');
    return;
  }

  const durCount = $('#srv-dur-num')?.value || 1;
  const durUnit = $('#srv-dur-unit')?.value || 'Monthly';
  const formattedDuration = formatServiceDuration(durCount, durUnit);

  const rawFeatures = sanitizeInputText($('#srv-features').value, 800);
  const features = rawFeatures
    ? rawFeatures.split(',').map(f => sanitizeInputText(f, 120)).filter(Boolean)
    : [];

  const payload = {
    title: sanitizeInputText($('#srv-title').value, 160),
    price_inr: currency === '₹' ? formattedPrice : '',
    price_usd: currency === '$' ? formattedPrice : '',
    duration: formattedDuration,
    description: sanitizeInputText($('#srv-desc').value, 1500),
    features,
    sort_order: state.services.length + 1
  };

  const { data, error } = await state.supabase.from('services').insert([payload]).select().single();
  if (error) {
    showToast(getSafeUserError(error, 'Failed to add service. Please try again.'));
    return;
  }

  clearDraftFields('srv-');
  state.services.push(data);
  writePublicCache();
  showToast('Service published.');
  render();
}

function openEditServiceModal(serviceId) {
  if (!requireAdminSession()) return;
  const srv = state.services.find(s => s.id === serviceId);
  if (!srv) return;

  const parsedPrice = parseServiceAmount(srv);
  const parsedDuration = parseServiceDuration(srv.duration);
  const featuresStr = Array.isArray(srv.features) ? srv.features.join(', ') : '';
  const previewText = formatServiceAmount(parsedPrice.symbol, parsedPrice.amount) || 'Auto-suffixes /rupees or /usd';
  const durPreview = formatServiceDuration(parsedDuration.count, parsedDuration.unit);
  modalEl.innerHTML = `
    <span class="modal-badge">Edit Package</span>
    <h3 class="modal-title">Edit Service</h3>
    <form onsubmit="handleSaveEditService(event, ${Number(srv.id)})">
      <label>Service Title</label>
      <input id="edit-srv-title" value="${escapeHtml(srv.title)}" required>
      <label>Currency Symbol &amp; Amount</label>
      <div class="currency-amount-row">
        <select id="edit-srv-currency" aria-label="Currency symbol" onchange="updateServiceAmountPreview('edit-srv')">
          <option value="₹" ${parsedPrice.symbol === '₹' ? 'selected' : ''}>&#8377; Rupees (/rupees)</option>
          <option value="$" ${parsedPrice.symbol === '$' ? 'selected' : ''}>$ USD (/usd)</option>
        </select>
        <input id="edit-srv-amount" value="${escapeHtml(parsedPrice.amount)}" required placeholder="e.g. 7500" oninput="updateServiceAmountPreview('edit-srv')">
      </div>
      <div id="edit-srv-amount-preview" class="currency-preview-note">Saved Price: ${escapeHtml(previewText)}</div>
      <label>Estimated Duration</label>
      <div class="duration-amount-row">
        <input id="edit-srv-dur-num" type="number" min="1" max="100" step="1" value="${Number(parsedDuration.count)}" required aria-label="Duration number" oninput="updateServiceDurationPreview('edit-srv')" onchange="updateServiceDurationPreview('edit-srv')">
        <select id="edit-srv-dur-unit" required aria-label="Duration unit" onchange="updateServiceDurationPreview('edit-srv')">
          ${SERVICE_DURATIONS.map(d => `<option value="${d}" ${parsedDuration.unit === d ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
      </div>
      <div id="edit-srv-dur-preview" class="currency-preview-note">Saved Duration: ${escapeHtml(durPreview)}</div>
      <label>Description</label>
      <textarea id="edit-srv-desc" rows="2" required>${escapeHtml(srv.description)}</textarea>
      <label>Key Features (comma-separated)</label>
      <input id="edit-srv-features" value="${escapeHtml(featuresStr)}">
      <div class="modal-actions" style="margin-top:20px;">
        <button class="btn w" type="button" onclick="modalEl.close()">Cancel</button>
        <button class="btn c" type="submit">Save Service</button>
      </div>
    </form>
  `;
  modalEl.showModal();
  enhanceCustomSelects(modalEl);
}

async function handleSaveEditService(e, id) {
  e.preventDefault();
  if (!requireAdminSession()) return;

  const currency = $('#edit-srv-currency')?.value === '$' ? '$' : '₹';
  const rawAmount = $('#edit-srv-amount')?.value.trim() || '';
  const formattedPrice = formatServiceAmount(currency, rawAmount);
  if (!formattedPrice) {
    showToast('Please enter a valid service amount.');
    return;
  }

  const durCount = $('#edit-srv-dur-num')?.value || 1;
  const durUnit = $('#edit-srv-dur-unit')?.value || 'Monthly';
  const formattedDuration = formatServiceDuration(durCount, durUnit);

  const rawFeatures = sanitizeInputText($('#edit-srv-features').value, 800);
  const features = rawFeatures
    ? rawFeatures.split(',').map(f => sanitizeInputText(f, 120)).filter(Boolean)
    : [];

  const updates = {
    title: sanitizeInputText($('#edit-srv-title').value, 160),
    price_inr: currency === '₹' ? formattedPrice : '',
    price_usd: currency === '$' ? formattedPrice : '',
    duration: formattedDuration,
    description: sanitizeInputText($('#edit-srv-desc').value, 1500),
    features
  };

  const { data, error } = await state.supabase
    .from('services')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    showToast(getSafeUserError(error, 'Could not update service.'));
    return;
  }

  modalEl.close();
  const idx = state.services.findIndex(s => s.id === id);
  if (idx !== -1) state.services[idx] = data;
  writePublicCache();
  showToast('Service updated.');
  render();
}

async function handleDeleteService(id) {
  if (!requireAdminSession()) return;
  const confirmed = await showCustomConfirm({
    badge: 'Remove Service',
    title: 'Delete Service Package?',
    message: 'Are you sure you want to delete this service package from the website?',
    confirmText: 'Delete Service',
    cancelText: 'Cancel',
    danger: true
  });
  if (!confirmed) return;

  const { error } = await state.supabase.from('services').delete().eq('id', id);
  if (error) {
    showToast(getSafeUserError(error, 'Could not delete service.'));
    return;
  }

  state.services = state.services.filter(s => s.id !== id);
  writePublicCache();
  showToast('Service deleted.');
  render();
}

async function handleCreateWork(e) {
  e.preventDefault();
  if (!requireAdminSession()) return;

  const payload = {
    title: sanitizeInputText($('#wrk-title').value, 180),
    client: sanitizeInputText($('#wrk-client').value, 180),
    region: sanitizeInputText($('#wrk-region').value, 100),
    category: sanitizeInputText($('#wrk-cat').value, 100),
    year: sanitizeInputText($('#wrk-year').value, 20),
    description: sanitizeInputText($('#wrk-desc').value, 1500),
    sort_order: state.works.length + 1
  };

  const { data, error } = await state.supabase.from('works').insert([payload]).select().single();
  if (error) {
    showToast(getSafeUserError(error, 'Failed to add case study.'));
    return;
  }

  clearDraftFields('wrk-');
  state.works.push(data);
  writePublicCache();
  showToast('Case study published.');
  render();
}

function openEditWorkModal(workId) {
  if (!requireAdminSession()) return;
  const work = state.works.find(w => w.id === workId);
  if (!work) return;

  modalEl.innerHTML = `
    <h3>Edit Case Study</h3>
    <form onsubmit="handleSaveEditWork(event, ${Number(work.id)})">
      <label>Campaign Title</label>
      <input id="edit-wrk-title" required maxlength="180" value="${escapeHtml(work.title)}">
      <label>Client Name</label>
      <input id="edit-wrk-client" required maxlength="180" value="${escapeHtml(work.client)}">
      <label>Region</label>
      <input id="edit-wrk-region" required maxlength="100" value="${escapeHtml(work.region)}">
      <label>Category</label>
      <input id="edit-wrk-cat" required maxlength="100" value="${escapeHtml(work.category)}">
      <label>Year</label>
      <input id="edit-wrk-year" required maxlength="20" value="${escapeHtml(work.year)}">
      <label>Description</label>
      <textarea id="edit-wrk-desc" rows="3" required maxlength="1500">${escapeHtml(work.description)}</textarea>
      <div style="display:flex; gap:10px; margin-top:20px;">
        <button class="btn c" type="submit">Save Case Study</button>
        <button class="btn w" type="button" onclick="modalEl.close()">Cancel</button>
      </div>
    </form>
  `;
  modalEl.showModal();
  enhanceCustomSelects(modalEl);
}

async function handleSaveEditWork(e, id) {
  e.preventDefault();
  if (!requireAdminSession()) return;

  const updates = {
    title: sanitizeInputText($('#edit-wrk-title').value, 180),
    client: sanitizeInputText($('#edit-wrk-client').value, 180),
    region: sanitizeInputText($('#edit-wrk-region').value, 100),
    category: sanitizeInputText($('#edit-wrk-cat').value, 100),
    year: sanitizeInputText($('#edit-wrk-year').value, 20),
    description: sanitizeInputText($('#edit-wrk-desc').value, 1500)
  };

  const { data, error } = await state.supabase
    .from('works')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    showToast(getSafeUserError(error, 'Could not update case study.'));
    return;
  }

  modalEl.close();
  const idx = state.works.findIndex(w => w.id === id);
  if (idx !== -1) state.works[idx] = data;
  writePublicCache();
  showToast('Case study updated.');
  render();
}

async function handleDeleteWork(id) {
  if (!requireAdminSession()) return;
  const confirmed = await showCustomConfirm({
    badge: 'Remove Case Study',
    title: 'Delete Case Study?',
    message: 'Are you sure you want to delete this showcase case study?',
    confirmText: 'Delete Case Study',
    cancelText: 'Cancel',
    danger: true
  });
  if (!confirmed) return;

  const { error } = await state.supabase.from('works').delete().eq('id', id);
  if (error) {
    showToast(getSafeUserError(error, 'Could not delete case study.'));
    return;
  }

  state.works = state.works.filter(w => w.id !== id);
  writePublicCache();
  showToast('Case study deleted.');
  render();
}

window.addEventListener('hashchange', () => {
  if (state.notifOpen) flushViewedNotifs();
  closeAllCustomSelects();
  state.contactSubmitted = false;
  state.authNotice = '';
  state.appError = '';
  state.notifOpen = false;
  state.editingBriefStatusId = null;
  if (isBrowserOffline()) {
    setOfflineState(true, false);
    render();
    return;
  }
  probeInternetConnectivity();
  render();
});

window.addEventListener('offline', () => {
  setOfflineState(true, true);
});

window.addEventListener('online', () => {
  retryOnlineConnection();
});

window.addEventListener('focus', () => {
  if (isBrowserOffline()) {
    render();
    return;
  }
  probeInternetConnectivity();
  verifySessionActive();
});

window.addEventListener('error', (event) => {
  if (!app || app.innerHTML.trim() === '') {
    state.appError = event?.message || 'Unexpected application error.';
    render();
  }
});

if (typeof document !== 'undefined' && document.addEventListener) {
  const persistTargetDraft = (e) => {
    const el = e?.target;
    if (el?.id && DRAFT_FIELDS.has(el.id)) {
      saveDraftField(el.id, el.value);
    }
  };
  let validationPopupQueued = false;
  document.addEventListener('invalid', (e) => {
    e.preventDefault();
    const field = e?.target;
    if (!field || validationPopupQueued) return;
    validationPopupQueued = true;
    Promise.resolve().then(() => {
      validationPopupQueued = false;
    });
    showCustomNotice({
      badge: 'Form Check',
      title: 'Please Check This Field',
      message: field.validationMessage || 'Please complete this required field correctly before submitting.'
    }).then(() => {
      field.focus?.();
    });
  }, true);
  document.addEventListener('input', persistTargetDraft);
  document.addEventListener('change', persistTargetDraft);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      if (isBrowserOffline()) {
        setOfflineState(true, false);
        render();
        return;
      }
      probeInternetConnectivity();
      verifySessionActive();
    }
  });
  document.addEventListener('click', (e) => {
    if (isBrowserOffline()) {
      const target = e?.target;
      const retryBtn = target?.closest?.('#offline-retry-btn');
      const themeBtn = target?.closest?.('#theme-btn');
      if (!retryBtn && !themeBtn && target?.closest?.('a, button')) {
        e?.preventDefault?.();
        e?.stopPropagation?.();
        showToast('Internet connection required to access tabs and features.');
        render();
        return;
      }
    }
    if (!e.target?.closest?.('.csel-wrap')) {
      closeAllCustomSelects();
    }
    if (!state.notifOpen) return;
    if (!e.target?.closest?.('.notif-wrap')) {
      flushViewedNotifs();
      state.notifOpen = false;
      renderUserActions(location.hash === '#/portal' ? state.portalView : '');
    }
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllCustomSelects();
      if (state.notifOpen) {
        flushViewedNotifs();
        state.notifOpen = false;
        renderUserActions(location.hash === '#/portal' ? state.portalView : '');
      }
    }
  });
}

setInterval(() => {
  if (typeof document === 'undefined' || document.visibilityState === 'visible') {
    probeInternetConnectivity();
    verifySessionActive();
  }
}, 25000);

hydratePublicCache();
restoreSessionNavState();
if (!location.hash && !isAuthCallbackUrl()) location.hash = '#/home';
render();
initPromise = initApp();
