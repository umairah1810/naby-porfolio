const scene = document.getElementById('albumScene');
const recordStack = document.getElementById('recordStack');
const vinyl = document.getElementById('vinyl');
const trackButtons = document.querySelectorAll('.track');
let opened = false;
let openTimer;

function setPeek(value){
  if(opened) return;
  const peek = Math.max(20, Math.min(48, value));
  scene.style.setProperty('--peek', `${peek}%`);
}
function handlePointerMove(event){
  if(opened || event.pointerType === 'touch') return;
  const rect = scene.getBoundingClientRect();
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  const vinylBounds = vinyl.getBoundingClientRect();
  const overRecord = event.clientX >= vinylBounds.left && event.clientX <= vinylBounds.right && event.clientY >= vinylBounds.top && event.clientY <= vinylBounds.bottom;
  // The reveal eases from a 20% peek toward 40%; pointer over the record gives a slightly deeper peek.
  setPeek(overRecord ? 40 : 20 + y * 20);
}
scene.addEventListener('pointermove', handlePointerMove);
scene.addEventListener('pointerleave', () => setPeek(20));

function openRecord(){
  if(opened) return;
  opened = true;
  scene.classList.add('is-opening');
  scene.classList.add('is-open');
  scene.style.setProperty('--peek','72%');
  clearTimeout(openTimer);
  openTimer = setTimeout(()=>scene.classList.remove('is-opening'), 1150);
}
vinyl.addEventListener('click', openRecord);
vinyl.addEventListener('keydown', (event)=>{ if(event.key === 'Enter' || event.key === ' '){ event.preventDefault(); openRecord(); }});
// Scroll is an alternative trigger. It does not move to a second slide: it opens the record in this scene.
scene.addEventListener('wheel', event=>{ if(event.deltaY > 0) openRecord(); }, {passive:true});
trackButtons.forEach(button=>button.addEventListener('click',()=>{
  if(!opened) openRecord();
  const target=document.getElementById(button.dataset.section);
  target?.scrollIntoView({behavior:'smooth'});
}));
const projects=[
 {title:'Brand Identity',description:'Replace this preview with the project brief, your role, skills used and outcome.',tag:'PROJECT 01'},
 {title:'Editorial & Poster',description:'A project focused on typography, layout, composition and visual communication.',tag:'PROJECT 02'},
 {title:'Digital Illustration',description:'Showcase drawing process, style, color decisions and final artwork.',tag:'PROJECT 03'},
 {title:'Web Design',description:'A digital project demonstrating interface layout and interaction.',tag:'PROJECT 04'},
 {title:'Motion / Video',description:'Show a motion project from concept through editing to the final result.',tag:'PROJECT 05'},
 {title:'Personal Project',description:'A self-initiated work that represents creative interests and direction.',tag:'PROJECT 06'}
];
const preview=document.getElementById('workPreview');
const workDial=document.getElementById('workDial');
function selectWork(index){
 const project=projects[index];
 preview.querySelector('span').textContent=project.tag;
 preview.querySelector('h2').textContent=project.title;
 preview.querySelector('p').textContent=project.description;
 workDial.querySelectorAll('button').forEach((button,i)=>button.classList.toggle('active',i===index));
 workDial.animate([{transform:'rotate(0deg)'},{transform:'rotate(12deg)'},{transform:'rotate(0deg)'}],{duration:550,easing:'ease-out'});
}
workDial.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>selectWork(Number(button.dataset.work))));
selectWork(0);
document.getElementById('playAgain').addEventListener('click',()=>{
  scene.classList.remove('is-open','is-opening');opened=false;setPeek(20);document.getElementById('album').scrollIntoView({behavior:'smooth'});
});
