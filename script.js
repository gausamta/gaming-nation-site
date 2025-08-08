// Small interactions: year, mobile nav toggle, simple subscribe UX
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Fake form submit: replace with real endpoint or provider
const form = document.getElementById('subscribe-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.querySelector('input[name="email"]').value.trim();
  if(!email){ alert('Please enter a valid email.'); return; }
  alert('Thanks! We got your email: ' + email + '\n(Replace with your form endpoint to collect emails)');
  form.reset();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    if(navLinks.classList.contains('show')) navLinks.classList.remove('show');
  });
});

// Simple helper to populate sample video cards (edit or remove)
const sampleVideos = [
  {id:'REPLACE_VIDEO_ID', title:'Asphalt 8 — Insane Last Lap!', meta:'1.2K views • 2 days ago', thumb:'thumb1.jpg'},
  {id:'REPLACE_VIDEO_ID_2', title:'Cricket Game — Final Over Thriller', meta:'3.7K views • 5 days ago', thumb:'thumb2.jpg'},
  {id:'REPLACE_VIDEO_ID_3', title:'Pro Tips — Drift Like A Boss', meta:'900 views • 1 week ago', thumb:'thumb3.jpg'}
];

const grid = document.getElementById('video-grid');
sampleVideos.forEach(v=>{
  const div = document.createElement('div');
  div.className = 'video-card';
  div.innerHTML = `<a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">
      <img src="${v.thumb}" alt="${v.title}">
      <div class="video-info"><h3>${v.title}</h3><p>${v.meta}</p></div>
    </a>`;
  grid.appendChild(div);
});

// Replace channel links placeholders when user sets them
function setChannelLinks(channelUrl, channelId, email){
  const anchors = [document.getElementById('channel-link'), document.getElementById('visit-channel-btn'), document.getElementById('channel-link-2')];
  anchors.forEach(a=>{ if(a) a.href = channelUrl; });
  const subscribeWidget = document.querySelector('.g-ytsubscribe');
  if(subscribeWidget) subscribeWidget.setAttribute('data-channelid', channelId || '');
  if(email) document.getElementById('biz-email').href = 'mailto:' + email;
}

// Use this in console: setChannelLinks('https://www.youtube.com/channel/YOUR_ID','YOUR_CHANNEL_ID','you@mail.com');
