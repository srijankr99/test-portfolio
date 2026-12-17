// sound.js: tiny synthesized UI sounds (Web Audio, no audio files, nothing downloaded).
//   hover  : very soft tick on links, buttons, tabs, rows, cards
//   click  : soft tap
//   id card: a gentle lanyard swish with a faint metal clink when the pointer touches the card
// Browsers only allow audio after the first click or key press, so sounds start after that.
// A speaker button in the nav mutes everything; the choice is remembered.

const KEY = 'sound';
const HOVER_TARGETS = 'a, button, summary, [role="tab"], .project-card, .row';
let ctx = null;
let master = null;
let muted = false;
try { muted = localStorage.getItem(KEY) === 'off'; } catch (e) { /* ignore */ }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.6;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return true;
}
const ready = () => ctx && ctx.state === 'running' && !muted;

// A short sine blip with a quick decay.
function blip({ freq, to = freq, dur = 0.06, gain = 0.05, type = 'sine', delay = 0 }) {
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(to, 20), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

let noiseBuf = null;
function noise() {
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}

const hover = () => blip({ freq: 1500, to: 1250, dur: 0.035, gain: 0.025 });
const click = () => {
  blip({ freq: 620, to: 380, dur: 0.07, gain: 0.07 });
  blip({ freq: 1240, to: 760, dur: 0.04, gain: 0.02 });
};

// Lanyard swish: filtered noise sweeping up then down, plus two quiet metallic rings.
function cardSwing() {
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noise();
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(320, t);
  bp.frequency.exponentialRampToValueAtTime(1300, t + 0.22);
  bp.frequency.exponentialRampToValueAtTime(500, t + 0.6);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.11, t + 0.16);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
  src.connect(bp).connect(g).connect(master);
  src.start(t);
  src.stop(t + 0.75);

  blip({ freq: 2300, dur: 0.35, gain: 0.018, delay: 0.05 });
  blip({ freq: 3150, dur: 0.28, gain: 0.012, delay: 0.09 });
  blip({ freq: 140, to: 90, dur: 0.12, gain: 0.04, delay: 0.02 }); // faint low thud of the card
}

export function initSound() {
  // Unlock audio on the first real gesture.
  const unlock = () => ensure();
  window.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true });

  // Hover (mouse only), de-duplicated per element.
  let last = null;
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse' || !ready()) return;
    if (e.target.closest('.id-hang__nudge')) return; // the card has its own sound
    const el = e.target.closest(HOVER_TARGETS);
    if (el && el !== last) hover();
    last = el;
  });

  // Click
  document.addEventListener('click', (e) => {
    if (!ready()) return;
    if (e.target.closest('a, button, summary, [role="tab"]')) click();
  });

  // ID card
  const card = document.querySelector('.id-hang__nudge');
  if (card) {
    let busy = false;
    card.addEventListener('pointerenter', () => {
      if (!ready() || busy) return;
      busy = true;
      cardSwing();
      setTimeout(() => { busy = false; }, 1700);
    });
  }

  // Mute button
  const btn = document.getElementById('sound-toggle');
  if (btn) {
    const paint = () => {
      btn.setAttribute('aria-pressed', String(!muted));
      btn.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
      btn.classList.toggle('is-muted', muted);
    };
    paint();
    btn.addEventListener('click', () => {
      muted = !muted;
      try { localStorage.setItem(KEY, muted ? 'off' : 'on'); } catch (e) { /* ignore */ }
      paint();
      if (!muted) ensure();
    });
  }
}
