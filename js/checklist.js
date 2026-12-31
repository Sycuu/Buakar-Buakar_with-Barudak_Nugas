// [id, nama, keterangan]
const DATA = {
  shopping: [['bakso','Bakso kecil'],['dumpling','Dumpling ayam (jika uang cukup)','OPTIONAL'],['sosis','Sosis'],['jagung','Jagung'],
    ['saus','Bumbu: Saus'],['kecap','Bumbu: Kecap'],['bbq','Bumbu: BBQ'],['mentega','Bumbu: Mentega'],['ikan','Ikan (jika tersedia)','OPTIONAL']],
  equipment: [['kompor','Kompor & gas','Acad'],['capit','Capit','Melmel'],['sendok','Sendok','Acad'],['kuas','Kuas (jika ada)','Acad'],
    ['piring','Piring lebar','Melmel'],['mangkok','Mangkok / baskom','Calca'],['alat','Alat bakar','Calca'],['tusuk','Tusuk sate','Melmel'],
    ['pesoo','Pesoo','Melmel'],['teko','Teko es / adana orson','Calca']]
};

document.querySelectorAll('[data-list]').forEach(box => {
  const type = box.dataset.list, key = 'barudak-' + type, items = DATA[type];
  const done = type === 'shopping' ? 'sudah dibeli' : 'sudah dibawa';
  let state = {};
  try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch {}

  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} };
  const progress = () => {
    const n = items.filter(([id]) => state[id]).length, pct = Math.round(n / items.length * 100);
    box.querySelector('.count').textContent = `${n} dari ${items.length} item ${done} (${pct}%)`;
    box.querySelector('.bar i').style.width = pct + '%';
  };
  const render = () => {
    box.querySelector('ul').innerHTML = items.map(([id, name, note]) => `<li><label>
      <input type="checkbox" data-id="${id}" ${state[id] ? 'checked' : ''}><span>${name}</span>
      <small>${note || ''}</small><small class="status">${state[id] ? '✅ ' + done : ''}</small></label></li>`).join('');
    progress();
  };

  box.addEventListener('change', e => {
    const input = e.target, label = input.parentElement;
    state[input.dataset.id] = input.checked;
    label.querySelector('.status').textContent = input.checked ? '✅ ' + done : '';
    label.classList.remove('pop'); void label.offsetWidth; label.classList.add('pop');
    save(); progress();
  });
  box.querySelector('.reset').onclick = () => {
    if (confirm('Yakin mau hapus semua centang di daftar ini?')) { state = {}; save(); render(); }
  };
  render();
});
