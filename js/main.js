// Lokasi Basecamp Kos Aliatriani
const MAPS_EMBED = 'https://maps.google.com/maps?q=-7.3753304,108.2321396&z=17&output=embed';
const MAPS_LINK = 'https://maps.app.goo.gl/5ggutTE4TSMCFs5V7';

const $ = s => document.querySelector(s);
$('#openMaps').href = MAPS_LINK;
if (MAPS_EMBED) $('#map').innerHTML = `<iframe src="${MAPS_EMBED}" title="Peta lokasi" loading="lazy"></iframe>`;

const menu = $('#menu'), burger = $('#burger');
const toggle = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => toggle(!menu.classList.contains('open'));
menu.onclick = () => toggle(false);

document.querySelectorAll('.chibi').forEach(c => c.onclick = () => {
  c.classList.add('wave');
  const r = c.getBoundingClientRect();
  burst(r.x + r.width / 2, r.y, 25);
  setTimeout(() => c.classList.remove('wave'), 1200);
});

const audio = $('#audio'), music = $('#music');
audio.volume = .5;
const syncMusic = () => {
  const on = !audio.paused;
  music.textContent = on ? '🔊' : '🔇';
  music.setAttribute('aria-pressed', on);
  music.setAttribute('aria-label', on ? 'Matikan musik' : 'Nyalakan musik');
};
audio.onplay = audio.onpause = syncMusic;

// Autoplay: dicoba saat dibuka. Kalau diblokir browser, menyala di sentuhan/klik pertama
const events = ['click', 'touchend', 'keydown'];
const stopWaiting = () => events.forEach(e => document.removeEventListener(e, firstTouch, true));
const tryPlay = () => audio.play().then(stopWaiting).catch(() => {});
function firstTouch(e) { if (!e.target.closest('.player')) tryPlay(); }
events.forEach(e => document.addEventListener(e, firstTouch, true));
tryPlay();

music.onclick = () => {
  stopWaiting();
  if (audio.paused) audio.play().catch(() => {}); else audio.pause();
};
$('#volume').oninput = e => audio.volume = e.target.value; // iPhone: volume diatur lewat tombol HP

const popup = $('#popup');
$('#open').onclick = () => {
  popup.showModal();
  popup.append(cv); // canvas ikut ke atas popup
  confetti();
};
popup.onclose = () => document.body.append(cv);

// Library CDN bersifat tambahan: halaman tetap jalan kalau gagal dimuat
if (window.lucide) lucide.createIcons();
if (window.AOS) AOS.init({ once: true, duration: 700 });
if (window.gsap && !calm) gsap.from('.chibi', { y: 80, opacity: 0, stagger: .18, duration: .9, ease: 'back.out(1.7)' });
burst(); setTimeout(burst, 700);
setInterval(() => { if (!document.hidden && scrollY < innerHeight) burst(); }, 3500);
