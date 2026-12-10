const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const plate = document.querySelector('.plate');
plate?.addEventListener('pointermove', e => {
  if (reduce.matches || e.pointerType !== 'mouse') return;
  const box=plate.getBoundingClientRect();
  plate.style.setProperty('--turn', ((e.clientX-box.left)/box.width*20-10)+'deg');
});
plate?.addEventListener('pointerleave',()=>plate.style.removeProperty('--turn'));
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
