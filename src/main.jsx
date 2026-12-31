import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { siteConfig as c } from './config';
import { PixelBackground } from './ui';
import { Landing, NewYear, Letter, Invitation, Ending } from './scenes';
import { playSfx, setMusic } from './audio';
import './styles.css';

Object.entries(c.theme).forEach(([k, v]) => document.documentElement.style.setProperty(`--${k}`, v));
if (!c.animations) document.documentElement.classList.add('still');

function App() {
  const [scene, setScene] = useState(0);
  const [yes, setYes] = useState(false);
  const [sound, setSound] = useState(c.soundOnByDefault);
  const sfx = name => sound && playSfx(name);
  const go = n => { sfx('click'); setScene(n); scrollTo(0, 0); };
  const toggle = () => { setSound(!sound); setMusic(!sound && scene > 0); };
  const scenes = [
    <Landing next={() => { setMusic(sound); go(1); }} />,
    <NewYear next={() => go(2)} />,
    <Letter next={() => go(3)} />,
    <Invitation sfx={sfx} finish={v => { setYes(v); go(4); }} />,
    <Ending yes={yes} restart={() => { setYes(false); setMusic(false); go(0); }} />,
  ];
  return <>
    <PixelBackground />
    <button className="sound" onClick={toggle} aria-pressed={sound}>♪ {sound ? 'ON' : 'OFF'}</button>
    <main key={scene} className="scene">{scenes[scene]}</main>
  </>;
}
createRoot(document.getElementById('root')).render(<App />);
