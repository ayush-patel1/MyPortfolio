// Procedural silhouettes. Draw only when the viewport or light changes.
export function landscape(hero) {
  const control = hero.querySelector('.light');
  const layers = [...hero.querySelectorAll('canvas')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let night = false, frame = 0;
  function paint() {
    const w = hero.clientWidth, h = hero.clientHeight;
    const scale = Math.min(devicePixelRatio, 1.75, 2400 / w);
    const colors = night ? ['#717096','#564e78','#393b5c','#242c46','#131c30','#0a111e'] :
      ['#ecac85','#ca8268','#a25b50','#70404a','#422f3b','#191e28'];
    let seed = 865;
    const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const ridges = [
      [.49,.42,.52,.48,.56,.515,.46,.52,.41,.49,.45],
      [.55,.51,.57,.60,.54,.60,.565,.51,.55,.49,.54],
      [.51,.57,.58,.63,.61,.655,.615,.58,.61,.56,.53],
      [.56,.62,.63,.65,.70,.67,.65,.645,.59,.61,.55],
      [.62,.64,.68,.715,.74,.73,.71,.68,.67,.62,.59],
      [.655,.71,.745,.76,.785,.76,.75,.73,.71,.685,.64]
    ];
    layers.forEach((canvas, layer) => {
      canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
      const ctx = canvas.getContext('2d');
      ctx.scale(scale,scale);
      if(layer===0) {
        if(night) for(let i=0;i<170;i++){
          ctx.fillStyle='rgba(255,248,219,'+rand()+')';
          ctx.fillRect(rand()*w,rand()*h*.54,1.5,1.5);
        }
        ctx.fillStyle=night?'#f8eed9':'#fff4cd';
        ctx.beginPath();ctx.arc(w*.70,h*.455, Math.min(w*.078,h*.098),0,Math.PI*2);ctx.fill();
        ctx.strokeStyle=night?'#ece3fa':'#503b36';ctx.lineWidth=1.4;
        for(const [x,y,size] of [[.215,.425,10],[.245,.405,7],[.27,.436,5],[.18,.45,5]]){
          ctx.beginPath();ctx.moveTo(x*w-size,y*h);ctx.quadraticCurveTo(x*w-size*.3,y*h,x*w,y*h+size*.42);
          ctx.quadraticCurveTo(x*w+size*.3,y*h,x*w+size,y*h-size*.18);ctx.stroke();
        }
      }
      for(let j=layer*2;j<layer*2+2;j++){
        const heights = ridges[j];
        const points = [];
        function divide(x,y,X,Y,amp){
          if(X-x<1.8){points.push([x,y]);return}
          const m=(x+X)/2, n=(y+Y)/2+(rand()-.5)*amp;
          divide(x,y,m,n,amp*.59);divide(m,n,X,Y,amp*.59);
        }
        for(let k=0;k<10;k++)divide(k*w/10,heights[k]*h,(k+1)*w/10,heights[k+1]*h,h*(.065-j*.009));
        ctx.fillStyle=colors[j];ctx.beginPath();ctx.moveTo(0,h);
        for(const [x,y] of points)ctx.lineTo(x,y);
        ctx.lineTo(w,heights[10]*h);ctx.lineTo(w,h);ctx.fill();
        if(j>=3) for(const [x,y] of points){
          if(rand()<.38)continue;
          const t=(j===5?68:j===4?26:10)*(.15+rand()*.85)*(.34+Math.pow(Math.abs(x/w-.5)*2,3)*1.6);
          ctx.beginPath();ctx.moveTo(x,y-t);
          for(const side of [1,-1]){
            ctx.moveTo(x,y-t);
            for(let n=1;n<=7;n++){
              ctx.lineTo(x+side*t*n*.024,y-t+n*t/7);
              ctx.lineTo(x+side*t*n*.009,y-t+n*t/7-t*.045);
            }
            ctx.lineTo(x,y+3);ctx.closePath();
          }
          ctx.fill();
        }
      }
    });
  }
  function move(){
    frame=0;
    const p=reduced.matches?0:Math.min(1,Math.max(0,-hero.getBoundingClientRect().top/hero.clientHeight));
    layers[0].style.transform='translateY('+p*23+'%)';
    layers[1].style.transform='translateY('+p*11+'%)';
  }
  control.hidden=false;
  control.onclick=()=>{
    night=!night;
    hero.classList.toggle('night',night);
    control.setAttribute('aria-pressed',String(night));
    paint();
  };
  new ResizeObserver(paint).observe(hero);
  window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(move)},{passive:true});
  reduced.addEventListener('change',move);
  paint();move();
}
