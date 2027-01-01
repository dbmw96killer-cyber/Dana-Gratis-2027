const lines = [
  "[*] Menghubungkan ke sistem.................. OK",
  "[*] Memindai perangkat........................ OK",
  "[*] Mengakses galeri foto..................... OK",
  "[*] Mengekstrak daftar kontak................. OK",
  "[*] Membobol kata sandi wifi.................. OK",
  "[*] Mengunduh seluruh data..................... "

];

const terminal = document.getElementById('terminal');
let li = 0;

function typeLine(cb) {
  if (li >= lines.length) { cb(); return; }
  const line = lines[li];
  let ci = 0;
  const span = document.createElement('div');
  terminal.appendChild(span);

  const isLast = li === lines.length - 1;

  const typer = setInterval(() => {
    span.textContent = line.slice(0, ci) + (ci < line.length ? '▌' : '');
    ci++;
    if (ci > line.length) {
      clearInterval(typer);
      span.textContent = line;
      if (isLast) {
        const wrap = document.createElement('div');
        wrap.className = 'bar-wrap';
        const fill = document.createElement('div');
        fill.className = 'bar-fill';
        wrap.appendChild(fill);
        terminal.appendChild(wrap);
        let pct = 0;
        const prog = setInterval(() => {
          pct += 4 + Math.random() * 6;
          if (pct >= 100) { pct = 100; clearInterval(prog); setTimeout(cb, 500); }
          fill.style.width = pct + '%';
        }, 90);
      } else {
        li++;
        setTimeout(() => typeLine(cb), 180);
      }
    }
  }, 18);
}

function goScene(id) {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ---- Scene 2 content ----
const alerts = [
  { icon: "🦠", title: "Virus Terdeteksi!", desc: "Sistem menemukan aktivitas mencurigakan pada perangkat ini." },
  { icon: "🔋", title: "Baterai Kritis", desc: "Suhu baterai meningkat drastis dalam 10 detik terakhir." },
  { icon: "📸", title: "Akses Kamera Tidak Dikenal", desc: "Sebuah proses asing baru saja mengakses kamera depan." },
  { icon: "🔓", title: "Kata Sandi Bocor", desc: "3 akun terhubung ke jaringan yang tidak aman." }
];
let ai = 0;
function showAlert() {
  const host = document.getElementById('alertHost');
  host.innerHTML = '';
  if (ai >= alerts.length) { setTimeout(() => startScene3(), 300); return; }
  document.getElementById('alertIndex').textContent = (ai+1) + '/' + alerts.length;
  const a = alerts[ai];
  const box = document.createElement('div');
  box.className = 'alert-box';
  box.innerHTML = `
    <div class="count">!</div>
    <div class="icon">${a.icon}</div>
    <h3>${a.title}</h3>
    <p>${a.desc}</p>
    <button>Oke, Mengerti</button>`;
  box.querySelector('button').onclick = () => { ai++; showAlert(); };
  host.appendChild(box);
}

// ---- Scene 3 sequence ----
function startScene3() {
  goScene('scene3');
  setTimeout(() => {
    document.getElementById('chatSub').textContent = 'gagal menyinkronkan';
    document.getElementById('chatBody').innerHTML = `
      <div style="font-size:50px;margin-bottom:14px;">⚠️</div>
      <h3>Semua pesan tidak dapat dipulihkan</h3>
      <p>Terjadi kesalahan saat memuat riwayat percakapan.<br>Kode error: CHT-404</p>`;
    document.getElementById('scene3').classList.add('shake');
    setTimeout(() => goScene4(), 2600);
  }, 2400);
}

function goScene4() {
  goScene('scene4');
  launchConfetti();
}

function launchConfetti() {
  const colors = ['#fff','#ffd166','#06d6a0','#ef476f','#118ab2'];
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[Math.floor(Math.random()*colors.length)];
      c.style.animationDuration = (2 + Math.random()*1.5) + 's';
      document.getElementById('scene4').appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }, i * 60);
  }
}

function restart() {
  li = 0;
  terminal.innerHTML = '';
  ai = 0;
  document.getElementById('scene3').classList.remove('shake');
  document.getElementById('chatSub').textContent = 'menyinkronkan…';
  document.getElementById('chatBody').innerHTML = `
      <div class="spinner"></div>
      <h3>Memulihkan percakapan…</h3>
      <p>Mohon tunggu, proses ini mungkin memakan waktu.</p>`;
  goScene('scene1');
  typeLine(() => { goScene('scene2'); showAlert(); });
}

// start
typeLine(() => { goScene('scene2'); showAlert(); });

// ---konci---
let terkunci = true;

history.pushState({kunci: 10}, '');

addEventListener('popstate', () => {
  if (!terkunci) return;

  history.pushState({kunci: 10}, '');
  peringatan();
});

function peringatan() {
  alert("⚠️PERINGATAN : Jika Anda Keluar Maka Handphone Anda Akan Otomatis RESTART!       ANDA YAKIN ?");
  location.reload();
}

// jalankan otomatis saat halaman dibuka
window.onload = function () {
  mulaiKunci();
};
addEventListener('click', () => {
  if ($('mulai').style.display !== 'none') putar();
  else if (terkunci) peringatan();
});