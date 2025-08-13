const scene = document.getElementById('scene');
const envelope = document.getElementById('envelope');
const seal = document.getElementById('seal');
const floaters = document.getElementById('floaters');

function toggleOpen(){
  envelope.classList.toggle('open');
  burstHearts();
}

function burstHearts(){
  floaters.innerHTML = '';
  const hearts = ['💖','💘','💝','💗','💓','💕'];
  const count = 14;
  for(let i=0;i<count;i++){
    const span = document.createElement('span');
    span.className = 'floater';
    span.textContent = hearts[Math.floor(Math.random()*hearts.length)];
    span.style.left = Math.floor(Math.random()*88 + 6) + '%';
    span.style.animationDelay = (Math.random()*0.8) + 's';
    span.style.fontSize = (16 + Math.random()*14) + 'px';
    floaters.appendChild(span);
  }
}

seal.addEventListener('click', toggleOpen);

scene.addEventListener('mousemove', (e)=>{
  const r = scene.getBoundingClientRect();
  const x = (e.clientX - r.left)/r.width - .5;
  const y = (e.clientY - r.top)/r.height - .5;
  envelope.style.transform = `rotateX(${y*-6}deg) rotateY(${x*8}deg)`;
});
scene.addEventListener('mouseleave', ()=> envelope.style.transform = '');

document.getElementById('replay').addEventListener('click', burstHearts);
document.getElementById('print').addEventListener('click', ()=> window.print());

setTimeout(()=>{ envelope.classList.add('open'); burstHearts(); }, 900);
