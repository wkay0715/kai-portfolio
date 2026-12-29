// A single reversible timeline driven by native scroll. Sticky positioning
// keeps the page navigable with touch, keyboard, anchors and a mouse alike.
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement;
 const stage=one('.stage'),seq=one('.sequence'),phone=one('.countdown');
 const intro=all('.words > *'),sky=one('.sphere'),sign=one('.sign'),heading=one('#workTitle');
 const device=one('.device'),clock=one('.clockface b'),task=one('.task span');
 const glint=one('.phone-glint'),aura=one('.aurora'),meter=one('.timeline i');
 const first=one('.first'),second=one('.second'),copy=one('.countdown .copy');
 const panels=['.schedule','.earth'].map(s=>({el:one(s),text:all(s+' .copy > *'),art:one(s+' .visual')}));
 const logo=one('.monogram'),bio=one('.bio'),story=one('.story'),lines=all('.story > *');
 const contact=one('#contact'),contactLines=all('#contact .reveal > *');
 const touched=new Set();
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
 const set=(el,key,value)=>{
   if(el.style[key]!==value)el.style[key]=value;
   touched.add(el);
 };
 const tr=(el,value)=>set(el,'transform',value);
 const opacity=(el,v)=>set(el,'opacity',String(Math.round(clamp(v)*1000)/1000));
 function fade(el,amount,shift=0,scale=1){
   opacity(el,amount);
   tr(el,'translate3d(0,'+shift.toFixed(2)+'px,0) scale('+scale.toFixed(4)+')');
 }
 let H,small,start,range,top,frame=0,needsLayout=true,active=false,previousDay=-1,endY;
 // Cache geometric reads outside the animation loop.
 const bounds=new Map();
 function measure(){
   H=innerHeight;small=innerWidth<=730;
   const header=one('header').offsetHeight;
   const hh=phone.offsetHeight;
   const pin=Math.max(header+8,Math.floor((H-hh+header)/2));
   top=seq.getBoundingClientRect().top+scrollY;
   start=top-pin;
   range=seq.offsetHeight-hh;
   endY=root.scrollHeight-H;
   for(const el of [stage,seq,...panels.map(p=>p.el),bio,story,contact]){
     const r=el.getBoundingClientRect();
     bounds.set(el,{top:r.top+scrollY,height:r.height});
   }
   phone.style.setProperty('--pin',pin+'px');
   phone.style.setProperty('--visual-width',Math.floor(hh*(innerWidth<=960?.69:.795))+'px');
   needsLayout=false;
 }
 function draw(){
   frame=0;
   if(!active)return;
   if(needsLayout)measure();
   const y=Math.max(0,scrollY);
   const pos=el=>bounds.get(el).top-y;
   const height=el=>bounds.get(el).height;
   const progress=el=>clamp((H-pos(el))/(H+height(el)));
   const hero=clamp(-pos(stage)/height(stage));
   for(let i=0;i<intro.length;i++){
     const t=smooth(.015+i*.053,.29+i*.069,hero);
     fade(intro[i],1-t,-t*(16+7*i),1+t*.045);
   }
   const arc=smooth(0,.86,hero);
   fade(sky,1-smooth(.42,.93,hero),-H*.095*arc,1+.34*arc);
   fade(sign,1-smooth(0,.28,hero),-18*arc);
   const reveal=smooth(0,.33,(H-(top-y-86))/H);
   const away=smooth(-.05,.2,(y-top+72)/H);
   fade(heading,reveal*(1-away),32*(1-reveal)-away*12);
   const entry=smooth(0,1,(y-top+H)/(H+top-start));
   const t=range>1?clamp((y-start)/range):smooth(.19,.79,progress(seq));
   const ease=.33*t+.67*smooth(0,1,t);
   const leave=smooth(0,.75,(y-start-range)/H);
   const out=smooth(.275,.435,t),incoming=smooth(.401,.565,t);
   fade(first,1-out,-out*23,1-.025*out);
   fade(second,incoming,23*(1-incoming),.975+.025*incoming);
   const arrive=smooth(.04,.72,(H-pos(seq))/H);
   fade(copy,arrive*(1-leave),32*(1-arrive)-26*leave);
   const scale=(small?.83:.79)+.1*entry+(small?.32:.37)*ease+.025*leave;
   const tx=(small?6:4)+(small?2:-1)*ease;
   const ty=8*(1-entry)+(small?1:2)*ease-6*leave;
   const rz=19-4*entry-23*ease-2*leave;
   const ry=-29+10*entry+26*ease;
   tr(device,'perspective(1250px) translate3d('+tx+'%,'+ty+'%,0) rotateY('+ry+'deg) rotateX('+(5-7*ease)+'deg) rotateZ('+rz+'deg) scale('+scale+')');
   tr(aura,'translate3d('+(-9*ease)+'%,'+(12-17*ease)+'%,0) scale('+(1+.15*ease)+')');
   opacity(aura,.23+ease*.75);
   tr(glint,'translateX('+(-63+126*t)+'%)');
   tr(meter,'scaleX('+(.08+.92*t)+')');
   const daysPassed=7*smooth(.04,.954,t);
   const step=Math.round(daysPassed);
   if(step!==previousDay){
     previousDay=step;
     clock.textContent='0'+(8-step);
     task.textContent='今天 · '+tasks[step];
   }
   const shift=daysPassed-step;
   const dip=smooth(.26,.5,Math.abs(shift));
   fade(clock,1-dip*.48,-shift*dip*24);
   fade(task,1-dip*.64,-shift*dip*13);
   panels.forEach(({el,text,art},i)=>{
     const p=progress(el);
     text.forEach((line,k)=>{
       const a=smooth(.01+.03*k,.205+.026*k,p),b=smooth(.57+.025*k,.76+.035*k,p);
       fade(line,a*(1-b),34*(1-a)-17*b);
     });
     const rise=smooth(.08,.52,p),drift=smooth(.52,.96,p);
     const zoom=i?.76+.24*rise+.09*drift:.84+.16*rise+.06*drift;
     const turn=i?-26*(1-rise)+14*drift:11*(1-rise)-5*drift;
     tr(art,'perspective(950px) translate3d(0,'+(65*(1-rise)-30*drift)+'px,0) rotateX('+(i?0:14*(1-rise))+'deg) rotateZ('+turn+'deg) scale('+zoom+')');
     opacity(art,smooth(.08,.33,p)*(1-smooth(.82,1,p)));
   });
   const lp=progress(bio),inK=smooth(.02,small?.36:.48,lp),outK=smooth(small?.38:.6,.91,lp);
   tr(logo,'perspective(950px) translate3d(0,'+(55*(1-inK)-32*outK)+'px,0) rotateY('+(-42*(1-inK)+20*outK)+'deg) rotateZ('+(-8*(1-inK)+4*outK)+'deg) scale('+(.81+.19*inK+.04*outK)+')');
   opacity(logo,inK*(1-outK));
   const read=progress(story);
   lines.forEach((line,i)=>{
     const a=smooth(.012+.041*i,.24+.044*i,read),b=smooth(.65+.04*i,.87+.04*i,read);
     fade(line,a*(1-b),30*(1-a)-19*b);
   });
   const final=clamp((H-pos(contact))/Math.max(1,Math.min(H,H-bounds.get(contact).top+endY)));
   contactLines.forEach((line,i)=>{
      const a=smooth(.03+.064*i,.59+.065*i,final);
      fade(line,a,34*(1-a),i===0?.92+.08*a:1);
   });
   contact.style.setProperty('--light',String(.53+.55*smooth(0,1,final)));
 }
 function schedule(){if(active&&!frame)frame=requestAnimationFrame(draw)}
 function resize(){needsLayout=true;schedule()}
 function enable(){
   active=!reduced.matches;
   root.classList.toggle('motion',active);
   if(active){needsLayout=true;draw()}
   else{
     touched.forEach(el=>{el.style.removeProperty('transform');el.style.removeProperty('opacity')});
     phone.style.removeProperty('--pin');contact.style.removeProperty('--light');
     previousDay=-1;clock.textContent='08';task.textContent='今天 · '+tasks[0];
   }
 }
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',resize,{passive:true});
 addEventListener('pageshow',resize);
 if('ResizeObserver' in window){
   const observer=new ResizeObserver(resize);
   [document.body,phone,stage,story].forEach(el=>observer.observe(el));
 }
 reduced.addEventListener('change',enable);
 enable();
})();
