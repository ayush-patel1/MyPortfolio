import { useEffect, useRef, useState } from 'react';
import './SystemAssembly.css';

const stages = [
  ['Provision', 'Create the virtual machines that make up a testbed.'],
  ['Connect', 'Inject credentials and register the deployment.'],
  ['Verify', 'Validate the console with OCR and run health checks.'],
  ['Recover', 'Handle failed steps and bring the testbed back to a healthy state.']
];
const clamp = x => Math.max(0, Math.min(1, x));

function Module({ index, progress }) {
  const seat = clamp(progress * 4 - index);
  const gap = (1 - seat) ** 2;
  const y = 275 - index * 35 - gap * (55 + index * 10);
  const x = 310 + gap * (index % 2 ? 28 : -28);
  return <g transform={`translate(${x} ${y})`} opacity={0.42 + seat * 0.58}>
    <path d="M-96 0 0 41 96 0 0 -41Z" fill={index === 3 ? '#dd9564' : '#a2c5b1'}/>
    <path d="M-96 0 0 41 0 60 -96 19Z" fill="#344b48"/>
    <path d="M0 41 96 0 96 19 0 60Z" fill="#526f64"/>
    {[0,1,2,3,4,5].map(n => <path key={n} d={`M${-78+n*9} ${13+n*3.84}l4 1.7`} stroke="#c6e5bc" strokeWidth="2.5"/>)}
    <path d="m28 37 48 -21" stroke="#eac9a2" strokeWidth="2"/>
    <path d="m-53 -4 49 -21 50 21 -49 21Z" fill="none" stroke="#45605a" strokeWidth="1.5"/>
    <text transform="matrix(1 .425 -1 .425 -18 -6)" fill="#22332e" fontFamily="monospace" fontSize="23">0{index+1}</text>
  </g>;
}

export default function SystemAssembly() {
  const scene = useRef(null);
  const [scroll, setScroll] = useState(0);
  const [manual, setManual] = useState(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = scene.current.getBoundingClientRect();
      const h = window.innerHeight;
      setScroll(clamp((h * .95 - r.top) / (r.height + h * .2)));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const change = () => { setReduced(pref.matches); queue(); };
    change();
    pref.addEventListener('change', change);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      pref.removeEventListener('change', change);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);
  const progress = manual ?? (reduced ? 1 : scroll);
  const active = Math.min(3, Math.max(0, Math.ceil(progress * 4) - 1));
  return <section id="testbed" className="assembly" ref={scene} aria-labelledby="assembly-heading">
    <div className="assembly-copy"><small>FIELD STUDY 01 / ZSCALER</small>
      <h2 id="assembly-heading">Inside the<br/><em>testbed.</em></h2>
      <p>A look inside the infrastructure I automated at Zscaler. Scroll to assemble the stack, or pick a step.</p>
      <div className="assembly-controls">{stages.map(([label], i) => <button type="button" key={label}
        aria-pressed={i === active} onClick={() => setManual((i + 1) / 4)}>{label}</button>)}</div>
      <p className="assembly-detail"><b>0{active + 1} / </b>{stages[active][1]}</p>
      {manual !== null && <button type="button" className="assembly-reset" onClick={() => setManual(null)}>Resume scroll ↗</button>}
    </div>
    <svg className="assembly-plot" viewBox="0 0 620 405" aria-hidden="true">
      <defs><pattern id="rack-grid" width="42" height="18" patternUnits="userSpaceOnUse"><path d="m0 9 21 -9 21 9 -21 9Z" fill="none" stroke="#a4c7ae" strokeOpacity=".15"/></pattern></defs>
      <path d="m42 283 268 -114 268 114 -268 114Z" fill="url(#rack-grid)"/>
      <g fill="none" stroke="#90ae97" strokeDasharray="3 5"><path d="M214 310V110m192 200V110M310 350V130"/></g>
      {[0,1,2,3].map(i => <Module key={i} index={i} progress={progress}/>)}
      <path d="M420 207h40l16 -18h58" fill="none" stroke="#d7a77e"/>
      <text x="477" y="181" fill="#e8c29b" fontFamily="monospace" fontSize="13">SYS / 04</text>
    </svg>
  </section>;
}
