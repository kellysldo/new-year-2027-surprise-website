import { siteConfig as c } from './config';
let ctx, musicTimer, track;
const ac = () => { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); return ctx; };
function tone(freq, at = 0, len = 0.1, vol = 0.05) {
  const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at;
  o.type = 'square'; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + len);
}
export function playSfx(name) {
  const fallback = () => (name === 'click' ? [660, 990] : [523, 659, 784, 1047, 784, 1047]).forEach((f, i) => tone(f, i * 0.09));
  if (c.audio[name]) new Audio(c.audio[name]).play().catch(fallback); else fallback();
}
const melody = [523, 659, 784, 659, 587, 698, 880, 698, 494, 587, 784, 587, 523, 659, 1047, 784];
function chiptune() {
  let i = 0;
  musicTimer = setInterval(() => { tone(melody[i % 16], 0, 0.22, 0.018); if (i % 4 === 0) tone(melody[i % 16] / 4, 0, 0.6, 0.025); i++; }, 280);
}
export function setMusic(on) {
  clearInterval(musicTimer); track?.pause();
  if (!on) return;
  if (!c.audio.music) return chiptune();
  track ||= Object.assign(new Audio(c.audio.music), { loop: true, volume: 0.4 });
  track.play().catch(chiptune);
}
