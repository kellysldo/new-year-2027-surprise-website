import { forwardRef, useEffect, useMemo, useState } from 'react';

const art = {
  heart: ['.pp.pp.', 'pwppppp', 'ppppppp', '.ppppp.', '..ppp..', '...p...'],
  star: ['..w..', '..w..', 'wwwww', '.www.', '.w.w.'],
  flower: ['.p.p.', 'ppwpp', '.ppp.', '..g..', 'gggg.', '..g..'],
  bow: ['pp...pp', 'ppp.ppp', 'pppwppp', 'ppp.ppp', '.p...p.'],
  cloud: ['....ss....', '..ssssss..', '.ssssssss.', 'ssssssssss'],
  envelope: ['dddddddddddd', 'dwddddddddwd', 'dwwddddddwwd', 'dwwwddddwwwd', 'dwwwwppwwwwd', 'dwwwwppwwwwd', 'dwwwwwwwwwwd', 'dddddddddddd'],
  kid: ['...hhhhhh...', '..hhhhhhhh..', '.hhffffffhh.', '.hfdffffdfh.', '.hfpffffpfh.', '.hhffddffhh.', '...cccccc...', '..fccccccf..', '..fccccccf..', '...cccccc...', '...dd..dd...'],
  tulips: [
    '.....c.c.....',
    '.p.p.ccc.w.w.',
    '.ppp.ccc.www.',
    '.ppp..g..www.',
    '..g...g...g..',
    '...g..g..g...',
    '....g.g.g....',
    '..sssssssss..',
    '...sssssss...',
    '....ppppp....',
    '.....sss.....',
    '.....g.g.....',
  ],
};
const colors = { p: 'var(--accent)', w: 'var(--highlight)', s: 'var(--secondary)', d: '#4a3a78', g: '#8fd0a8', f: '#ffd9c2', h: '#5b3b63', c: 'var(--primary)' };

export const Sprite = ({ name, size = 48, className = '', tint = {} }) => (
  <svg className={`sprite ${className}`} width={size} viewBox={`0 0 ${art[name][0].length} ${art[name].length}`} shapeRendering="crispEdges" aria-hidden="true">
    {art[name].flatMap((row, y) => [...row].map((k, x) => k !== '.' && <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={tint[k] || colors[k]} />))}
  </svg>
);

export const Kids = ({ wave }) => (
  <div className={`kids ${wave ? 'wave' : ''}`}>
    <Sprite name="kid" size={96} />
    <Sprite name="heart" size={28} className="float" />
    <Sprite name="kid" size={96} tint={{ h: '#2c2440', c: 'var(--accent)' }} />
  </div>
);

export const PixelButton = forwardRef(({ className = '', ...props }, ref) => <button ref={ref} type="button" className={`btn ${className}`} {...props} />);
export const PixelDialogue = ({ children, className = '' }) => <div className={`dialogue ${className}`}>{children}</div>;

export function PixelBackground() {
  const bits = useMemo(() => Array.from({ length: 34 }, () => ({
    left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s`,
  })), []);
  return <div className="bg" aria-hidden="true">
    {bits.map((style, i) => <i key={i} style={style} className={i % 7 ? 'dot' : 'dot heartdot'}>{i % 7 ? '' : '♥'}</i>)}
    <Sprite name="cloud" size={120} className="cloud one" /><Sprite name="cloud" size={80} className="cloud two" />
  </div>;
}

export function Fireworks() {
  return <div className="fx" aria-hidden="true">
    {[[20, 22], [78, 18], [50, 12], [12, 62], [88, 58]].map(([x, y], n) => (
      <span key={n} className="burst" style={{ left: `${x}%`, top: `${y}%`, '--d': `${1 + n * 0.5}s` }}>
        {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--a': `${i * 30}deg` }} />)}
      </span>))}
    {Array.from({ length: 30 }, (_, i) => <b key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${2 + (i % 10) * 0.4}s` }} />)}
  </div>;
}

export function Typewriter({ text, animate, onDone }) {
  const [n, setN] = useState(animate ? 0 : text.length);
  useEffect(() => {
    if (n >= text.length) { onDone(); return; }
    const t = setTimeout(() => setN(n + 1), 32);
    return () => clearTimeout(t);
  }, [n]);
  return <p className="typed" onClick={() => setN(text.length)}>
    <span className="sr">{text}</span>
    <span aria-hidden="true">{text.slice(0, n)}<span className="cursor">▌</span></span>
  </p>;
}
