const slides=document.querySelectorAll('.slide');
const total=slides.length;
let cur=0;

function show(i){
  slides.forEach((s,idx)=>{
    s.classList.remove('active','prev');
    if(idx===i) s.classList.add('active');
    else if(idx<i) s.classList.add('prev');
  });
  cur=i;
  document.getElementById('counter').textContent=`${i+1} / ${total}`;
  document.getElementById('progress').style.width=((i/(total-1))*100)+'%';
}

function go(dir){
  const next=cur+dir;
  if(next>=0&&next<total) show(next);
}

document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key===' ') go(1);
  else if(e.key==='ArrowLeft') go(-1);
});

show(0);
