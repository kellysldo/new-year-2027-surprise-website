import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { siteConfig as c } from './config';
import { Sprite, Kids, PixelButton, PixelDialogue, Fireworks, Typewriter } from './ui';
import { playSfx } from './audio';

const Photo = ({ src }) => src ? <img className="photo" src={src} alt="A memory of us" /> : null;

export function Landing({ next }) {
  const [opening, setOpening] = useState(false);
  const open = () => { setOpening(true); setTimeout(next, c.animations ? 700 : 0); };
  return <>
    <p className="badge blink">{c.landing.badge}</p>
    <div className={`env ${opening ? 'opening' : ''}`}><Sprite name="bow" size={56} /><Sprite name="envelope" size={180} /></div>
    <h1>{c.landing.title}</h1>
    <p>{c.landing.subtitle}</p>
    <PixelButton onClick={open} disabled={opening}>{c.landing.button}</PixelButton>
    <small>{c.landing.footer}</small>
  </>;
}

export function NewYear({ next }) {
  const [step, setStep] = useState(c.animations ? 3 : 0);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { if (step) { const t = setTimeout(() => setStep(step - 1), 900); return () => clearTimeout(t); } }, [step]);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (step) return <div key={step} className="count">{step}</div>;
  const left = Math.max(0, Math.floor((new Date(c.newYearDate) - now) / 1000));
  return <>
    <Fireworks />
    <div className="year"><s>{c.year - 1}</s><strong>{c.year}</strong></div>
    <h1 className="big">{c.newYear.title}</h1>
    <div className="row"><Sprite name="heart" /><Sprite name="tulips" size={60} className="float" /><Sprite name="heart" /></div>
    <p>{c.newYear.subtitle}</p>
    {left > 0 && <p className="badge">{Math.floor(left / 86400)}d {Math.floor(left / 3600) % 24}h {Math.floor(left / 60) % 60}m {left % 60}s to go</p>}
    <PixelButton onClick={next}>{c.newYear.button}</PixelButton>
  </>;
}

export function Letter({ next }) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  const all = c.letter.paragraphs;
  const last = i >= all.length - 1;
  return <>
    <h2>{c.letter.title}</h2>
    {!open ? <>
      <button className="plain float" onClick={() => { setOpen(true); }} aria-label="Open the letter"><Sprite name="envelope" size={220} /></button>
      <p className="blink">{c.letter.openHint}</p>
    </> : <PixelDialogue className="paper">
      <Photo src={c.images.letterPhoto} />
      <Typewriter key={i} animate={c.animations && !matchMedia('(prefers-reduced-motion: reduce)').matches}
        text={all[i].replaceAll('{name}', c.recipientName)} onDone={() => setDone(true)} />
      {done && <Sprite key={i} name="heart" size={30} className="pop" />}
      {done && last && <p>♡ {c.senderName}</p>}
      <PixelButton disabled={!done} onClick={() => { if (last) return next(); setDone(false); setI(i + 1); }}>
        {last ? c.letter.last : c.letter.next}
      </PixelButton>
    </PixelDialogue>}
  </>;
}

export function Invitation({ sfx, finish }) {
  const v = c.invitation;
  const [yes, setYes] = useState(false);
  const [pos, setPos] = useState(null);
  const [dodges, setDodges] = useState(0);
  const yesRef = useRef(), noRef = useRef(), lastDodge = useRef(0);

  const dodge = () => {
    if (performance.now() - shownAt.current < 1000) return;
    if (performance.now() - lastDodge.current < 250) return;
    lastDodge.current = performance.now();
    const n = noRef.current.getBoundingClientRect(), y = yesRef.current.getBoundingClientRect();
    const maxX = document.documentElement.clientWidth - n.width - 12, maxY = innerHeight - n.height - 12;
    let spot;
    for (let t = 0; t < 100; t++) {
      const x = 12 + Math.random() * Math.max(0, maxX - 12), top = 70 + Math.random() * Math.max(0, maxY - 70);
      const hitsYes = x < y.right + 24 && x + n.width > y.left - 24 && top < y.bottom + 24 && top + n.height > y.top - 24;
      const tooClose = Math.hypot(x - n.left, top - n.top) < 100;
      if (!hitsYes && !tooClose) { spot = { left: x, top }; break; }
    }
    setPos(spot || { left: 12, top: 70 });
    setDodges(d => d + 1);
  };

  const shownAt = useRef(performance.now());

  useEffect(() => {
    const reset = () => setPos(null);
    addEventListener('resize', reset); addEventListener('scroll', reset);
    return () => { removeEventListener('resize', reset); removeEventListener('scroll', reset); };
  }, []);

  if (yes) return <>
    <Fireworks /><Kids />
    <h1>{v.yesResponse[0]}</h1>
    <Sprite name="tulips" size={180} className="float" />
    {v.yesResponse.slice(1).map(t => <p key={t}>{t}</p>)}
    <PixelButton onClick={() => finish(true)}>{v.continueText}</PixelButton>
  </>;

  const no = <PixelButton className={`no ${pos ? 'loose' : ''}`} style={pos || undefined} ref={noRef}
    onPointerEnter={e => { if (e.pointerType === 'mouse') dodge(); }}
    onPointerDown={e => { e.preventDefault(); dodge(); }}
    // Mouse and touch dodge. Keyboard activation (detail 0) is accepted as a real "no".
    onClick={e => (e.detail === 0 ? finish(false) : dodge())}>{v.noText}</PixelButton>;

  return <>
    <h2>{v.title}</h2>
    <Kids />
    <div className="row"><Sprite name="flower" /><Sprite name="heart" size={30} /><Sprite name="flower" /></div>
    <PixelDialogue><p>{v.lead}</p><p><strong>{v.question}</strong></p></PixelDialogue>
    <div className="row choices">
      <button className="btn yes" ref={yesRef} onClick={() => { sfx('celebrate'); setYes(true); }}>{v.yesText}</button>
      {pos ? <>{<span className="hole" />}{createPortal(no, document.body)}</> : no}
    </div>
    <p aria-live="polite">{dodges ? v.dodgeMessages[(dodges - 1) % v.dodgeMessages.length] : '\u00a0'}</p>
    {dodges >= v.honestNoAfter && <button className="plain link" onClick={() => finish(false)}>{v.honestNo}</button>}
  </>;
}

export function Ending({ yes, restart }) {
  const e = c.ending;
  const endingPhotos = c.images.endingPhotos?.length
    ? c.images.endingPhotos
    : c.images.endingPhoto
      ? [c.images.endingPhoto]
      : c.images.gallery?.length
        ? c.images.gallery
        : [];
  return <>
    <p className="badge blink">{e.badge}</p>
    <h1>{yes ? e.yesMessage : e.alternativeMessage}</h1>
    <p>{yes ? e.yesSubtitle : e.alternativeSubtitle}</p>
    <div className="row">
      {endingPhotos.map(src => <Photo key={src} src={src} />)}
    </div>
    <div className="sunset"><i /><Kids wave /></div>
    <p>{e.madeFor}<br />Your lovey, {c.senderName}</p>
    <PixelButton onClick={restart}>{e.replay}</PixelButton>
  </>;
}
