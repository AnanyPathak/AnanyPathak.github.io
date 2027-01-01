// ============================================================================
// Procedural Web Audio SFX Engine — Zero external downloads, zero latency!
// Sounds unlock automatically on the user's first click/tap.
// ============================================================================
class SoundFX {
  constructor() {
    this.ctx = null;
    this.noiseBuf = null;
    this.enabled = localStorage.getItem("ap_sfx_muted") !== "1";
    this.masterGain = null;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.52;
      this.masterGain.connect(this.ctx.destination);
      // Pre-bake 1.5s white noise buffer for whooshes, jets & paper snaps
      const len = Math.floor(this.ctx.sampleRate * 1.5);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    localStorage.setItem("ap_sfx_muted", this.enabled ? "0" : "1");
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.52 : 0.0001, this.ctx.currentTime, 0.02);
    }
    if (this.enabled) this.uiClick();
  }

  // Crisp missile launch: ignition punch + rising rocket roar + stereo flare
  missile() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;

    // 1. Sub punch
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = "triangle";
    sub.frequency.setValueAtTime(165, t);
    sub.frequency.exponentialRampToValueAtTime(42, t + 0.28);
    subG.gain.setValueAtTime(0.65, t);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    sub.connect(subG).connect(this.masterGain);
    sub.start(t);
    sub.stop(t + 0.36);

    // 2. High-energy ignition hiss
    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(900, t);
    bp.frequency.exponentialRampToValueAtTime(3400, t + 0.14);
    bp.frequency.exponentialRampToValueAtTime(520, t + 0.78);
    bp.Q.value = 1.6;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, t);
    ng.gain.linearRampToValueAtTime(0.75, t + 0.03);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.82);
    n.connect(bp).connect(ng).connect(this.masterGain);
    n.start(t);
    n.stop(t + 0.85);

    // 3. Whistling rocket pitch tail
    const w = ctx.createOscillator();
    const wg = ctx.createGain();
    w.type = "sine";
    w.frequency.setValueAtTime(680, t);
    w.frequency.exponentialRampToValueAtTime(220, t + 0.45);
    wg.gain.setValueAtTime(0.14, t);
    wg.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
    w.connect(wg).connect(this.masterGain);
    w.start(t);
    w.stop(t + 0.5);
  }

  // Barrel roll / evade dodge: sweeping Doppler wind rush
  dodge() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;

    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 2.4;
    bp.frequency.setValueAtTime(320, t);
    bp.frequency.exponentialRampToValueAtTime(2100, t + 0.24);
    bp.frequency.exponentialRampToValueAtTime(260, t + 0.62);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.68, t + 0.16);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.66);

    if (ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.setValueAtTime(-0.85, t);
      pan.pan.linearRampToValueAtTime(0.85, t + 0.55);
      n.connect(bp).connect(g).connect(pan).connect(this.masterGain);
    } else {
      n.connect(bp).connect(g).connect(this.masterGain);
    }
    n.start(t);
    n.stop(t + 0.68);

    // Subtle turbine dip-and-rise
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = "sawtooth";
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 520;
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(240, t + 0.22);
    osc.frequency.exponentialRampToValueAtTime(120, t + 0.55);
    og.gain.setValueAtTime(0.001, t);
    og.gain.linearRampToValueAtTime(0.16, t + 0.12);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.58);
    osc.connect(lp).connect(og).connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.6);
  }

  // Origami paper fold/snap when switching to Paper Plane, turbine chirp for Jet
  craftSwitch(isPaper) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    if (isPaper) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(1800, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.45, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      n.connect(hp).connect(g).connect(this.masterGain);
      n.start(t);
      n.stop(t + 0.11);
      // Soft rising chime
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(420, t + 0.03);
      o.frequency.exponentialRampToValueAtTime(660, t + 0.18);
      og.gain.setValueAtTime(0.16, t + 0.03);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(og).connect(this.masterGain);
      o.start(t + 0.03);
      o.stop(t + 0.24);
    } else {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = "sawtooth";
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(400, t);
      lp.frequency.exponentialRampToValueAtTime(1800, t + 0.18);
      o.frequency.setValueAtTime(180, t);
      o.frequency.exponentialRampToValueAtTime(420, t + 0.22);
      og.gain.setValueAtTime(0.22, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      o.connect(lp).connect(og).connect(this.masterGain);
      o.start(t);
      o.stop(t + 0.3);
    }
  }

  // Soft tactile pop for paint swatches
  paintPop() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(360, t);
    o.frequency.exponentialRampToValueAtTime(680, t + 0.06);
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    o.connect(g).connect(this.masterGain);
    o.start(t);
    o.stop(t + 0.13);
  }

  // Atmospheric biome shift shimmer chord
  biomeShift(key) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const chords = {
      meadow: [330, 415, 494],
      city: [294, 370, 440],
      desert: [262, 330, 392],
      iceland: [392, 494, 587],
      islands: [349, 440, 523],
      dusk: [220, 262, 330],
    };
    const notes = chords[key] || chords.meadow;
    notes.forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, t + i * 0.035);
      g.gain.setValueAtTime(0.001, t + i * 0.035);
      g.gain.linearRampToValueAtTime(0.11, t + i * 0.035 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.035 + 0.48);
      o.connect(g).connect(this.masterGain);
      o.start(t + i * 0.035);
      o.stop(t + i * 0.035 + 0.52);
    });
  }

  // Subtle radar lock-on beep for Free Orbit toggle
  orbitBeep(on) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "square";
    o.frequency.setValueAtTime(on ? 880 : 620, t);
    o.frequency.setValueAtTime(on ? 1175 : 440, t + 0.06);
    g.gain.setValueAtTime(0.09, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g).connect(this.masterGain);
    o.start(t);
    o.stop(t + 0.18);
  }

  // Crisp UI click for filters & buttons
  uiClick() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(520, t);
    o.frequency.exponentialRampToValueAtTime(280, t + 0.04);
    g.gain.setValueAtTime(0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    o.connect(g).connect(this.masterGain);
    o.start(t);
    o.stop(t + 0.065);
  }

  // Sci-fi plasma blaster / laser beam shot for Jetstrike Pilot
  blaster() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;

    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sawtooth";
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(3600, t);
    lp.frequency.exponentialRampToValueAtTime(480, t + 0.22);
    o.frequency.setValueAtTime(1180, t);
    o.frequency.exponentialRampToValueAtTime(140, t + 0.22);
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    o.connect(lp).connect(g).connect(this.masterGain);
    o.start(t);
    o.stop(t + 0.26);

    // Crisp transient snap
    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(2800, t);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.42, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    n.connect(hp).connect(ng).connect(this.masterGain);
    n.start(t);
    n.stop(t + 0.09);
  }

  // Energy shield activate / deactivate hum
  shield(on) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const freqs = on ? [280, 420, 560] : [520, 340, 210];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t + i * 0.03);
      o.frequency.exponentialRampToValueAtTime(on ? f * 1.18 : f * 0.72, t + 0.34);
      g.gain.setValueAtTime(0.001, t + i * 0.03);
      g.gain.linearRampToValueAtTime(0.14, t + i * 0.03 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      o.connect(g).connect(this.masterGain);
      o.start(t + i * 0.03);
      o.stop(t + 0.4);
    });
  }

  // Sparkling coin chime when clicking/flying past the coin or logo
  coin() {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    [987, 1318].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t + i * 0.06);
      g.gain.setValueAtTime(0.16, t + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.06 + 0.24);
      o.connect(g).connect(this.masterGain);
      o.start(t + i * 0.06);
      o.stop(t + i * 0.06 + 0.26);
    });
  }
}

export const sfx = new SoundFX();
