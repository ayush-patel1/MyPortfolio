const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const plate = document.querySelector('.plate');
if (plate) {
  const cards = [...plate.querySelectorAll('.portrait')];
  const controls = plate.querySelector('.flips');
  const label = plate.querySelector('#slide-name');
  const surface = plate.querySelector('.slides');
  let current = 0;
  let start = null;
  function show(index, direction = 0) {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      card.hidden = false;
      const depth = (i - current + cards.length) % cards.length;
      card.dataset.depth = depth;
      card.setAttribute('aria-hidden', String(depth !== 0));
    });
    label.textContent = '0' + (current + 1) + ' / 03  ·  ' + cards[current].dataset.label;
    if (direction && !reduce.matches) {
      cards[current].animate([
        { translate: (direction * 32) + '% 0', rotate: (direction * 10) + 'deg' },
        { translate: '0 0', rotate: '0deg' }
      ], { duration: 340, easing: 'cubic-bezier(.2,.8,.25,1)' });
    }
  }
  controls.hidden = false;
  show(0);
  const move = step => show(current + step, step);
  controls.children[0].onclick = () => move(-1);
  controls.children[1].onclick = () => move(1);
  controls.addEventListener('keydown', e => {
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  surface.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    surface.setPointerCapture(e.pointerId);
    start = e.clientX;
  });
  surface.addEventListener('pointermove', e => {
    if (!e.isPrimary || reduce.matches) return;
    if (start !== null) {
      surface.style.setProperty('--drag', (e.clientX - start) + 'px');
    } else if (e.pointerType === 'mouse') {
      const box = surface.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      plate.style.setProperty('--turn', (x * 24 - 12) + 'deg');
      plate.style.setProperty('--light', (x * 100) + '%');
    }
  });
  function reset() {
    start = null;
    surface.style.removeProperty('--drag');
    plate.style.removeProperty('--turn');
    plate.style.removeProperty('--light');
  }
  surface.addEventListener('pointerup', e => {
    if (!e.isPrimary || start === null) return;
    const dx = e.clientX - start;
    reset();
    if (Math.abs(dx) > 35) move(dx < 0 ? 1 : -1);
  });
  surface.addEventListener('lostpointercapture', reset);
  surface.addEventListener('pointerleave', () => { if (start === null) reset(); });
  reduce.addEventListener('change', reset);
}
const range=document.querySelector('#ratio');
if(range){
  const button=document.querySelector('#play'), output=document.querySelector('output'), path=document.querySelector('#signal');
  document.querySelector('.labcontrols').hidden=false;
  let frame=0, phase=0, last=0;
  function draw(){
    const ratio=Number(range.value);
    let d='';
    for(let x=0;x<=720;x+=3){const t=x/720*Math.PI*4;d+=(x?'L':'M')+x+' '+(115+44*Math.sin(t+phase)+38*Math.sin(t*ratio-phase)).toFixed(2)}
    path.setAttribute('d',d);output.value=ratio.toFixed(1);
  }
  function tick(now){phase+=last?Math.min(now-last,50)*.001:0;last=now;draw();frame=requestAnimationFrame(tick)}
  function stop(){cancelAnimationFrame(frame);frame=0;last=0;button.textContent='Play wave'}
  button.addEventListener('click',()=>{if(frame){stop()}else{button.textContent='Pause wave';frame=requestAnimationFrame(tick)}});
  range.addEventListener('input',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});reduce.addEventListener('change',stop);draw();
}
