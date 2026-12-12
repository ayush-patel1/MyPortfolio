const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.summit');
if (hero) {
  import('./landscape.js').then(({landscape})=>landscape(hero));
  const controls = document.querySelector('.view-switch');
  controls.hidden=false;
  const gallery=document.querySelector('.projects');
  [...controls.children].forEach((button,index)=>{
    button.onclick=()=>{
      gallery.classList.toggle('compact',index===1);
      for(const option of controls.children) option.setAttribute('aria-pressed',String(option===button));
    };
  });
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
