// +07:00 = WIB (Asia/Jakarta), jadi hasilnya sama di zona waktu mana pun
const TARGET = Date.parse('2027-01-02T09:00:00+07:00');
let celebrated = false;

function updateCountdown() {
  const left = Math.max(0, Math.ceil((TARGET - Date.now()) / 1000));
  const values = { days: left / 86400, hours: left / 3600 % 24, minutes: left / 60 % 60, seconds: left % 60 };
  for (const [id, v] of Object.entries(values)) {
    const el = document.getElementById(id), text = String(Math.floor(v)).padStart(2, '0');
    if (el.textContent !== text) {
      el.textContent = text;
      el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
    }
  }
  if (!left && !celebrated) {
    celebrated = true;
    document.getElementById('started').hidden = false;
    confetti();
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);
