for(let i=0;i<25;i++){
 let h=document.createElement('div');
 h.className='heart';
 h.innerHTML='❤️';
 h.style.left=Math.random()*100+'vw';
 h.style.animationDuration=(6+Math.random()*8)+'s';
 document.body.appendChild(h);
}

const screens=document.querySelectorAll('.screen');
let current=0;

function updateBar(){
 document.getElementById('bar').style.width=((current)/(screens.length-1))*100+'%';
}
updateBar();

function next(){
 screens[current].classList.remove('active');
 current++;
 screens[current].classList.add('active');
 updateBar();
 if(current===screens.length-1) startConfetti();
}

function chosen(){
 alert("👀 Interesting choice... Your answer has been recorded.");
 next();
}

const btn=document.getElementById('nothingBtn');
function run(){
 const x=Math.random()*300-150;
 const y=Math.random()*200-100;
 btn.style.transform=`translate(${x}px,${y}px)`;
}
btn.addEventListener('mouseover',run);
btn.addEventListener('click',run);

function startConfetti(){
 const canvas=document.getElementById('confetti');
 canvas.style.display='block';
 const ctx=canvas.getContext('2d');
 canvas.width=innerWidth;
 canvas.height=innerHeight;
 let p=[];
 for(let i=0;i<150;i++){
  p.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:4+Math.random()*4,vy:2+Math.random()*3});
 }
 setInterval(()=>{
  ctx.clearRect(0,0,canvas.width,canvas.height);
  p.forEach(a=>{
   ctx.fillStyle=['#fff','#ffebf3','#ffd1e8'][Math.floor(Math.random()*3)];
   ctx.fillRect(a.x,a.y,a.r,a.r);
   a.y+=a.vy;
   if(a.y>canvas.height)a.y=0;
  });
 },30);
}