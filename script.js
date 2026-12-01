const scene = document.getElementById('albumScene');
const album = document.getElementById('album');
const vinyl = document.getElementById('vinyl');
const dialCenter = document.querySelector('.dial-center');
const trackButtons = document.querySelectorAll('.track');
let opened = false;
let openTimer;

function openRecord() {
  if (opened) return;
  opened = true;
  scene.classList.add('is-open');
}
function resetRecord() {
  opened = false;
  scene.classList.remove('is-open');
  document.getElementById('recordStack').style.transform = 'translate(-50%,-50%) translateY(52%)';
  document.getElementById('albumCover').style.transform = 'translate(-50%,-50%)';
  album.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
vinyl.addEventListener('click', openRecord);
vinyl.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openRecord(); }
});
dialCenter.addEventListener('click', resetRecord);
dialCenter.setAttribute('role', 'button');
dialCenter.setAttribute('tabindex', '0');
dialCenter.setAttribute('aria-label', 'Return to album cover');
dialCenter.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); resetRecord(); }
});
// Scroll progress drives a gradual reveal. Scrolling back up restores the sleeve.
function updateScrollReveal() {
  const rect = album.getBoundingClientRect();
  const range = Math.max(1, album.offsetHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, -rect.top / range));
  const stack = document.getElementById('recordStack');
  const revealY = 52 - progress * 52;
  stack.style.transform = `translate(-50%,-50%) translateY(${revealY}%)`;
  if (progress > 0.36) {
    opened = true;
    scene.classList.add('is-open');
  } else {
    opened = false;
    scene.classList.remove('is-open');
  }
  // Sleeve stays present while the record opens; it never abruptly disappears.
  const cover = document.getElementById('albumCover');
  const coverLift = Math.min(progress * 9, 9);
  cover.style.transform = `translate(-50%,-50%) translateY(-${coverLift}%)`;
}
window.addEventListener('scroll', updateScrollReveal, { passive: true });
trackButtons.forEach(button => button.addEventListener('click', () => {
  openRecord();
  document.getElementById(button.dataset.section)?.scrollIntoView({ behavior: 'smooth' });
}));
const projects = [
  { title: 'Brand Identity', description: 'Replace this preview with the project brief, your role, skills used and outcome.', tag: 'PROJECT 01' },
  { title: 'Editorial & Poster', description: 'A project focused on typography, layout, composition and visual communication.', tag: 'PROJECT 02' },
  { title: 'Digital Illustration', description: 'Showcase drawing process, style, color decisions and final artwork.', tag: 'PROJECT 03' },
  { title: 'Web Design', description: 'A digital project demonstrating interface layout and interaction.', tag: 'PROJECT 04' },
  { title: 'Motion / Video', description: 'Show a motion project from concept through editing to the final result.', tag: 'PROJECT 05' },
  { title: 'Personal Project', description: 'A self-initiated work that represents creative interests and direction.', tag: 'PROJECT 06' }
];
const preview = document.getElementById('workPreview');
const workDial = document.getElementById('workDial');
function selectWork(index) {
  const project = projects[index];
  preview.querySelector('span').textContent = project.tag;
  preview.querySelector('h2').textContent = project.title;
  preview.querySelector('p').textContent = project.description;
  workDial.querySelectorAll('button').forEach((button, i) => button.classList.toggle('active', i === index));
}
workDial.querySelectorAll('button').forEach(button => button.addEventListener('click', () => selectWork(Number(button.dataset.work))));
selectWork(0);
document.getElementById('playAgain').addEventListener('click', resetRecord);
