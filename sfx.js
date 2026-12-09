/*!
 * Saoud SFX — drop-in UI sound engine  v1.0.0
 * Sounds: Saoud SFX Pack (@saoudalajme + Kenney.nl) — CC0 1.0, no attribution required.
 *
 * Quick start
 *   <script src="/sfx/sfx.js" defer></script>
 *   <button data-sfx="tap">Order</button>
 *   <button data-sfx-toggle aria-label="Sound">🔊</button>
 *   SFX.play('success')
 *
 * Options (call before or after load):
 *   SFX.init({ base: '/sfx/', volume: 0.6, enabled: true, autoTap: false, haptics: false })
 */
(function (root) {
  'use strict';

  var MAP = {"tap":{"f":["sounds/tap.mp3","sounds/tap-2.mp3","sounds/tap-3.mp3"],"g":"ui","v":1,"u":"Any button / link / card press"},"tap.soft":{"f":["sounds/tap-soft.mp3","sounds/tap-soft-2.mp3","sounds/tap-soft-3.mp3"],"g":"ui","v":1,"u":"Secondary buttons, chips, quantity +/-"},"hover":{"f":["sounds/hover.mp3","sounds/hover-2.mp3"],"g":"ui","v":0.6,"u":"Desktop hover only (never on touch)"},"select":{"f":["sounds/select.mp3","sounds/select-2.mp3"],"g":"ui","v":1,"u":"Choose an option, radio, size, branch"},"toggle.on":{"f":["sounds/toggle-on.mp3"],"g":"ui","v":1,"u":"Switch turned on"},"toggle.off":{"f":["sounds/toggle-off.mp3"],"g":"ui","v":1,"u":"Switch turned off"},"check":{"f":["sounds/check.mp3"],"g":"ui","v":1,"u":"Checkbox ticked, copied to clipboard"},"tab":{"f":["sounds/tab.mp3","sounds/tab-2.mp3"],"g":"ui","v":1,"u":"Tab / category / language switch"},"open":{"f":["sounds/open.mp3"],"g":"ui","v":1,"u":"Modal, bottom sheet, drawer, item detail opens"},"close":{"f":["sounds/close.mp3"],"g":"ui","v":1,"u":"Modal / sheet / drawer closes"},"back":{"f":["sounds/back.mp3"],"g":"ui","v":1,"u":"Back / cancel / dismiss"},"expand":{"f":["sounds/expand.mp3"],"g":"ui","v":1,"u":"Accordion / section expands"},"collapse":{"f":["sounds/collapse.mp3"],"g":"ui","v":1,"u":"Accordion / section collapses"},"swipe":{"f":["sounds/swipe.mp3","sounds/swipe-2.mp3","sounds/swipe-3.mp3","sounds/swipe-4.mp3"],"g":"ui","v":1,"u":"Carousel / card swipe, slide change"},"page":{"f":["sounds/page.mp3"],"g":"ui","v":1,"u":"Route / screen transition"},"tick":{"f":["sounds/tick.mp3"],"g":"ui","v":1,"u":"Stepper, slider detent, picker scroll"},"type":{"f":["sounds/type.mp3","sounds/type-2.mp3","sounds/type-3.mp3","sounds/type-4.mp3"],"g":"ui","v":0.7,"u":"PIN / OTP digit entry, admin inputs"},"add":{"f":["sounds/add.mp3"],"g":"ui","v":1,"u":"Add to order / cart / favourites"},"remove":{"f":["sounds/remove.mp3"],"g":"ui","v":1,"u":"Remove from order / cart"},"pop":{"f":["sounds/pop.mp3"],"g":"ui","v":1,"u":"Badge / toast / tooltip appears"},"drop":{"f":["sounds/drop.mp3"],"g":"ui","v":1,"u":"Drag-and-drop released, reorder in admin"},"delete":{"f":["sounds/delete.mp3"],"g":"ui","v":1,"u":"Item deleted (admin)"},"scan":{"f":["sounds/scan.mp3"],"g":"ui","v":1,"u":"QR scanned, photo captured"},"success":{"f":["sounds/success.mp3"],"g":"feedback","v":1,"u":"Saved, sent, order placed, joined"},"confirm":{"f":["sounds/confirm.mp3"],"g":"feedback","v":1,"u":"Smaller positive confirmation"},"error":{"f":["sounds/error.mp3"],"g":"feedback","v":1,"u":"Validation fail, request failed"},"warning":{"f":["sounds/warning.mp3"],"g":"feedback","v":1,"u":"Are-you-sure dialogs, soft warnings"},"notify":{"f":["sounds/notify.mp3"],"g":"feedback","v":1,"u":"In-app notification / new order in admin"},"ding":{"f":["sounds/ding.mp3"],"g":"feedback","v":1,"u":"Order ready, waiter call, timer done"},"stamp":{"f":["sounds/stamp.mp3","sounds/stamp-2.mp3"],"g":"reward","v":1,"u":"Loyalty stamp lands on card"},"points":{"f":["sounds/points.mp3"],"g":"reward","v":1,"u":"Points / cashback added"},"coins":{"f":["sounds/coins.mp3"],"g":"reward","v":1,"u":"Wallet / balance counter rolling"},"unlock":{"f":["sounds/unlock.mp3"],"g":"reward","v":1,"u":"Reward / tier unlocked"},"levelup":{"f":["sounds/levelup.mp3"],"g":"reward","v":1,"u":"Tier upgrade (Silver to Gold)"},"sparkle":{"f":["sounds/sparkle.mp3"],"g":"reward","v":1,"u":"Celebration, confetti, free item earned"},"chime":{"f":["sounds/chime.mp3"],"g":"reward","v":1,"u":"Welcome / app ready (once per session)"},"whoosh":{"f":["sounds/whoosh.mp3","sounds/whoosh-2.mp3"],"g":"brand","v":1,"u":"Hero / section reveal (GSAP ScrollTrigger)"},"whoosh.fast":{"f":["sounds/whoosh-fast.mp3","sounds/whoosh-fast-2.mp3"],"g":"brand","v":1,"u":"Fast slide-in, logo fly-in"},"reveal":{"f":["sounds/reveal.mp3"],"g":"brand","v":1,"u":"Card flip, image reveal"},"zip":{"f":["sounds/zip.mp3"],"g":"brand","v":1,"u":"Counter / number tick-up start"},"impact":{"f":["sounds/impact.mp3"],"g":"brand","v":1,"u":"Headline lands, logo hit (video/intro)"},"thud":{"f":["sounds/thud.mp3"],"g":"brand","v":1,"u":"Heavy drop accent (video)"},"stinger":{"f":["sounds/stinger.mp3"],"g":"brand","v":1,"u":"Intro / outro stinger (promo video)"},"glitch":{"f":["sounds/glitch.mp3"],"g":"brand","v":1,"u":"Tech/glitch transition (video)"}};

  var GROUP_GAIN = { ui: 0.8, feedback: 0.9, reward: 1.0, brand: 1.0 };
  var JITTER = { ui: 0.04, feedback: 0, reward: 0, brand: 0.02 };
  var HAPTIC = { success: [12], error: [30, 40, 30], warning: [20], stamp: [18], unlock: [10, 30, 20], levelup: [10, 30, 20], points: [8] };
  var STORE_KEY = 'sfx:enabled';
  var VOL_KEY = 'sfx:volume';

  var scriptEl = document.currentScript;
  var cfg = {
    base: scriptEl ? scriptEl.src.replace(/[^/]*$/, '') : '/sfx/',
    volume: 0.6,
    enabled: true,
    autoTap: false,     // play 'tap' on every button/[role=button] that has no data-sfx
    haptics: false,     // navigator.vibrate on feedback/reward events (Android)
    preload: ['tap', 'tap.soft', 'select', 'tab', 'open', 'close', 'add', 'success', 'error'],
    throttleMs: 45,
    maxVoices: 8
  };

  var ctx = null, master = null, buffers = {}, loading = {}, lastIdx = {}, lastAt = {}, voices = 0;
  var canHover = root.matchMedia && root.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var saved = store(STORE_KEY); if (saved !== null) cfg.enabled = saved === '1';
  var savedVol = parseFloat(store(VOL_KEY)); if (!isNaN(savedVol)) cfg.volume = savedVol;

  function ensureCtx() {
    if (ctx) return ctx;
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = cfg.volume;
    master.connect(ctx.destination);
    return ctx;
  }

  // Browsers block audio until a user gesture: unlock on the first one.
  function unlock() {
    var c = ensureCtx();
    if (c && c.state === 'suspended') c.resume();
    cfg.preload.forEach(load);
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { root.removeEventListener(t, unlock, true); });
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { root.addEventListener(t, unlock, true); });

  function url(file) { return cfg.base + file; }

  function load(name) {
    var ev = MAP[name];
    if (!ev || !ensureCtx()) return Promise.resolve();
    return Promise.all(ev.f.map(function (file) {
      if (buffers[file]) return buffers[file];
      if (loading[file]) return loading[file];
      loading[file] = fetch(url(file))
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then(function (ab) { return new Promise(function (ok, no) { ctx.decodeAudioData(ab, ok, no); }); })
        .then(function (b) { buffers[file] = b; return b; })
        .catch(function (e) { delete loading[file]; console.warn('[SFX] could not load', file, e); });
      return loading[file];
    }));
  }

  function pick(name, n) {
    if (n === 1) return 0;
    var i = Math.floor(Math.random() * n);
    if (i === lastIdx[name]) i = (i + 1) % n;   // never the same variant twice in a row
    lastIdx[name] = i;
    return i;
  }

  function play(name, opts) {
    opts = opts || {};
    var ev = MAP[name];
    if (!ev) { console.warn('[SFX] unknown sound:', name); return; }
    if (!cfg.enabled || document.hidden) return;
    if (name === 'hover' && !canHover) return;
    var now = Date.now();
    if (now - (lastAt[name] || 0) < cfg.throttleMs) return;
    lastAt[name] = now;

    if (cfg.haptics && HAPTIC[name] && navigator.vibrate) { try { navigator.vibrate(HAPTIC[name]); } catch (e) {} }

    var c = ensureCtx();
    var file = ev.f[pick(name, ev.f.length)];
    var vol = (opts.volume != null ? opts.volume : 1) * ev.v * (GROUP_GAIN[ev.g] || 1);

    if (!c) { var a = new Audio(url(file)); a.volume = Math.min(1, vol * cfg.volume); a.play().catch(function () {}); return; }
    if (c.state === 'suspended') c.resume();

    var buf = buffers[file];
    if (!buf) { load(name).then(function () { if (buffers[file] && opts._retry !== true) { opts._retry = true; lastAt[name] = 0; play(name, opts); } }); return; }
    if (voices >= cfg.maxVoices) return;

    var src = c.createBufferSource();
    src.buffer = buf;
    var j = opts.rate != null ? opts.rate : 1 + (Math.random() * 2 - 1) * (JITTER[ev.g] || 0);
    src.playbackRate.value = j;
    var g = c.createGain();
    g.gain.value = vol;
    src.connect(g); g.connect(master);
    voices++;
    src.onended = function () { voices--; };
    src.start(0);
  }

  function setEnabled(on) {
    cfg.enabled = !!on;
    store(STORE_KEY, on ? '1' : '0');
    syncToggles();
    root.dispatchEvent(new CustomEvent('sfx:change', { detail: { enabled: cfg.enabled, volume: cfg.volume } }));
    if (on) play('toggle.on');
  }

  function setVolume(v) {
    cfg.volume = Math.max(0, Math.min(1, v));
    store(VOL_KEY, String(cfg.volume));
    if (master) master.gain.value = cfg.volume;
    root.dispatchEvent(new CustomEvent('sfx:change', { detail: { enabled: cfg.enabled, volume: cfg.volume } }));
  }

  function syncToggles() {
    document.querySelectorAll('[data-sfx-toggle]').forEach(function (el) {
      el.setAttribute('aria-pressed', String(cfg.enabled));
      el.classList.toggle('sfx-off', !cfg.enabled);
    });
  }

  // ---- Declarative binding -------------------------------------------------
  //  data-sfx="tap"            plays on click
  //  data-sfx-hover="hover"    plays on mouseenter (desktop only)
  //  data-sfx-open / data-sfx-close   for <details>: plays on toggle
  //  data-sfx-toggle           sound on/off button
  //  data-sfx="none"           opt out of autoTap
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-sfx-toggle],[data-sfx],button,[role="button"],a.btn');
    if (!t) return;
    if (t.hasAttribute('data-sfx-toggle')) { setEnabled(!cfg.enabled); return; }
    var n = t.getAttribute('data-sfx');
    if (n === 'none') return;
    if (!n && t.type === 'checkbox') n = t.checked ? 'check' : 'tap.soft';
    if (!n && cfg.autoTap && !t.disabled) n = 'tap';
    if (n && !t.disabled && t.getAttribute('aria-disabled') !== 'true') play(n);
  }, true);

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('input[type=checkbox][role=switch],input[type=checkbox][data-sfx-switch]')) play(t.checked ? 'toggle.on' : 'toggle.off');
    else if (t.matches('input[type=radio],select')) play(t.getAttribute('data-sfx') || 'select');
  }, true);

  document.addEventListener('toggle', function (e) {
    var t = e.target;
    if (t && t.tagName === 'DETAILS' && (t.hasAttribute('data-sfx-open') || cfg.autoTap)) play(t.open ? (t.getAttribute('data-sfx-open') || 'expand') : (t.getAttribute('data-sfx-close') || 'collapse'));
  }, true);

  document.addEventListener('mouseover', function (e) {
    var t = e.target.closest && e.target.closest('[data-sfx-hover]');
    if (!t || t.contains(e.relatedTarget)) return;
    play(t.getAttribute('data-sfx-hover') || 'hover');
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncToggles); else syncToggles();

  var SFX = {
    version: '1.0.0',
    init: function (o) { for (var k in o) cfg[k] = o[k]; if (o && o.volume != null) setVolume(o.volume); var s = store(STORE_KEY); if (s !== null && !(o && 'forceEnabled' in o)) cfg.enabled = s === '1'; syncToggles(); return SFX; },
    play: play,
    preload: function (names) { (names || Object.keys(MAP)).forEach(load); },
    enable: function () { setEnabled(true); },
    disable: function () { setEnabled(false); },
    toggle: function () { setEnabled(!cfg.enabled); return cfg.enabled; },
    setVolume: setVolume,
    get enabled() { return cfg.enabled; },
    get volume() { return cfg.volume; },
    list: function () { return Object.keys(MAP).map(function (k) { return { name: k, group: MAP[k].g, use: MAP[k].u }; }); },
    /** GSAP: SFX.at(tl, 'whoosh', '<') adds a sound at a timeline position */
    at: function (tl, name, position, opts) { return tl.call(function () { play(name, opts); }, null, position); }
  };

  root.SFX = SFX;
  if (typeof module === 'object' && module.exports) module.exports = SFX;
})(typeof window !== 'undefined' ? window : this);
