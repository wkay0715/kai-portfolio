const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const dialog=one('#case'), cards=all('.project'), demos=all('.demo');
all('.details').forEach((button,i)=>{
  button.addEventListener('click',()=>{
    one('#projectName').textContent=cards[i].querySelector('h3').textContent;
    demos.forEach((panel,k)=>panel.hidden=k!==i);
    dialog.showModal();dialog.scrollTop=0;
  });
});
one('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
const tasks=['确认报到时间','查看校区地图','准备报到材料','激活校园账号','查看选课指南','核对第一周课表','整理上课用品','设好明天的闹钟','新学期，出发！'];
const days=one('#days');
function changeDay(){
 const n=Number(days.value);
 one('#day').textContent=String(8-n).padStart(2,'0');
 one('#task').textContent=tasks[n];
 days.setAttribute('aria-valuetext',n===8?'开学日':'还有'+(8-n)+'天');
}
days.oninput=changeDay;changeDay();
const shifts=all('.switch button');
shifts.forEach((button,i)=>button.onclick=()=>{
 shifts.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 one('.classdemo').classList.toggle('fixed',i===1);
 one('.elective small').textContent=i?'10:00 – 11:00':'09:00 – 10:00';
 one('.status').textContent=i?'已错开两门课，周二没有时间冲突。':'两门课时间冲突，请尝试另一班次。';
});
const hour=one('#hour');
function updateCities(){
 const t=Number(hour.value);
 all('.zones div').forEach((city,i)=>{
  const local=t-[0,8,13][i],h=(local+24)%24;
  city.querySelector('b').textContent=String(h).padStart(2,'0')+':00';
  city.querySelector('small').textContent=local<0?'1 月 14 日':'1 月 15 日';
  city.classList.toggle('sun',h>=7&&h<18);
 });
 hour.setAttribute('aria-valuetext','北京时间'+t+'点');
}
hour.oninput=updateCities;updateCities();
