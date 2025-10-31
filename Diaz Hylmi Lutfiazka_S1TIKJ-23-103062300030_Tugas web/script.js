const $ = (sel) => document.querySelector(sel);

document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

document.getElementById('alertBtn')?.addEventListener('click', () => {
  alert('Halo! Ini contoh pop-up alert dari JavaScript 🎉');
  const lead = document.querySelector('.lead');
  if (lead) lead.textContent = 'Tombol alert ditekan! Teks ini diubah secara dinamis dengan JavaScript.';
});

const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;

  const nama = document.getElementById('nama');
  const email = document.getElementById('email');
  const pesan = document.getElementById('pesan');

  const set = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };

  set('err-nama', ''); set('err-email', ''); set('err-pesan', '');

  if (!nama.value.trim()) { ok = false; set('err-nama', 'Nama tidak boleh kosong.'); }
  if (!email.value.trim()) {
    ok = false; set('err-email', 'Email tidak boleh kosong.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    ok = false; set('err-email', 'Format email tidak valid.');
  }
  if (!pesan.value.trim()) { ok = false; set('err-pesan', 'Pesan tidak boleh kosong.'); }

  const status = document.getElementById('statusText');
  if (ok) { status.textContent = 'Terima kasih! Form berhasil divalidasi.'; form.reset(); }
  else { status.textContent = 'Periksa kembali input Anda.'; }
});

(function() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(saved === 'light'));
  }
})();

const themeBtn2 = document.getElementById('themeBtn');
themeBtn2?.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const next = isLight ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

(function() {
  const path = location.pathname.split('/').pop() || 'index.html';
  const map = { 'index.html': 'home', 'fitur.html': 'fitur', 'artikel.html': 'artikel', 'tentang.html': 'tentang', 'kontak.html': 'kontak' };
  const key = map[path] || 'home';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.dataset.nav === key) a.classList.add('active');
  });
})();

document.getElementById('quickTheme')?.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const next = isLight ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// definetely didn't use gpt for research purposes ;)