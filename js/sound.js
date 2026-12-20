/* ============================================================
   BIO TOWER: Retro 8-bit / 16-bit Web Audio Sound Engine
   ============================================================ */

window.SFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur, type = 'square', vol = 0.08, slideTo = null, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noise(dur, vol = 0.07, filterFreq = 1600, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const sampleCount = Math.max(1, Math.floor(c.sampleRate * dur));
    const buffer = c.createBuffer(1, sampleCount, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    const gain = c.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
    src.stop(now + dur + 0.01);
  }

  return {
    get muted() { return muted; },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    slash() {
      noise(0.08, 0.08, 2400);
      tone(520, 0.08, 'sawtooth', 0.05, 190);
    },
    batSwing() {
      noise(0.11, 0.09, 900);
      tone(210, 0.12, 'triangle', 0.09, 95);
    },
    thrust() {
      noise(0.11, 0.07, 1700);
      tone(340, 0.12, 'triangle', 0.07, 130);
    },
    gunshot() {
      noise(0.11, 0.14, 1100);
      tone(220, 0.09, 'sawtooth', 0.09, 55);
    },
    shotgun() {
      noise(0.22, 0.18, 650);
      tone(150, 0.16, 'sawtooth', 0.12, 38);
    },
    rifleShot() {
      noise(0.07, 0.11, 1600);
      tone(290, 0.06, 'square', 0.07, 90);
    },
    throwRock() {
      tone(300, 0.09, 'triangle', 0.06, 520);
    },
    hitEnemy() {
      tone(170, 0.07, 'square', 0.06, 85);
      noise(0.05, 0.05, 900);
    },
    zombieDie() {
      tone(190, 0.16, 'sawtooth', 0.06, 55);
      tone(120, 0.14, 'square', 0.04, 42, 0.06);
    },
    playerHurt() {
      tone(160, 0.16, 'sawtooth', 0.1, 60);
      noise(0.12, 0.08, 500);
    },
    dash() {
      noise(0.1, 0.05, 2600);
      tone(280, 0.09, 'sine', 0.04, 480);
    },
    pickup() {
      tone(523, 0.07, 'square', 0.06);
      tone(784, 0.1, 'square', 0.06, null, 0.06);
    },
    eat() {
      tone(392, 0.07, 'triangle', 0.07);
      tone(523, 0.08, 'triangle', 0.07, null, 0.07);
      tone(659, 0.12, 'triangle', 0.07, null, 0.14);
    },
    levelUp() {
      const notes = [523, 659, 784, 1046];
      notes.forEach((n, idx) => tone(n, 0.14, 'square', 0.07, null, idx * 0.09));
    },
    stairs() {
      const notes = [330, 392, 494, 659];
      notes.forEach((n, idx) => tone(n, 0.09, 'triangle', 0.07, null, idx * 0.07));
    },
    talk() {
      tone(420 + Math.random() * 140, 0.045, 'square', 0.04);
    },
    alarm() {
      tone(680, 0.18, 'sawtooth', 0.06, 440);
      tone(680, 0.18, 'sawtooth', 0.06, 440, 0.24);
    },
    flaskBreak() {
      noise(0.16, 0.11, 2800);
      tone(900, 0.12, 'triangle', 0.06, 260);
    },
    helicopter() {
      for (let i = 0; i < 6; i++) {
        noise(0.07, 0.07, 450, i * 0.11);
      }
      tone(262, 0.2, 'square', 0.06, null, 0.1);
      tone(330, 0.2, 'square', 0.06, null, 0.3);
      tone(392, 0.22, 'square', 0.06, null, 0.5);
      tone(523, 0.45, 'square', 0.07, null, 0.72);
    }
  };
})();
