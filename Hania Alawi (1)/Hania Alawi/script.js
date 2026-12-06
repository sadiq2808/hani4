const imgs=["images/dest-1.jpg", "images/dest-2.jpg", "images/dest-3.jpg"];
const titles=['Forest Wild Life','Forest Wild Life','Forest Wild Life'];
let o=0;const box=document.getElementById('cards');
function draw(){
 box.innerHTML=[0,1,2].map(i=>{const k=(o+i)%3;
  return `<article class="dest"><div class="img"><img alt="${titles[k]}" src="${imgs[k]}"></div><div class="row"><div><b>${titles[k]}</b><small>⌖ NRT, Indonesia</small></div><span class="rate">★ 4.7</span></div></article>`}).join('');
}
function go(d){box.style.opacity=0;setTimeout(()=>{o=(o+d+3)%3;draw();box.style.opacity=1},200);
 document.getElementById('prev').classList.toggle('on',d<0);document.getElementById('next').classList.toggle('on',d>0)}
document.getElementById('prev').onclick=()=>go(-1);
document.getElementById('next').onclick=()=>go(1);
draw();
const f=document.getElementById('f'),msg=document.getElementById('msg');
f.addEventListener('submit',e=>{e.preventDefault();
 const v=Object.fromEntries(new FormData(f));
 msg.className='msg er';
 if(!v.n.trim()){msg.textContent='Enter your name.';return}
 if(!/^\S+@\S+\.\S+$/.test(v.e)){msg.textContent='Enter a valid email address.';return}
 if(v.m.trim().length<5){msg.textContent='Write a short message.';return}
 msg.className='msg ok';msg.textContent='Thanks, '+v.n.trim()+'. Your message was sent.';f.reset()});
