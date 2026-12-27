// ==========================================================
// TAMBAHAN BARU - 16. LATIHAN SOAL INTERAKTIF
// Event listener untuk tombol periksa, tampilkan jawaban,
// reset, kirim ke guru, dan salin laporan.
// ==========================================================
(function () {
  'use strict';

  // Jawaban benar untuk 4 soal
  const JAWABAN = {
    1: { m: 3 },         // hanya gradien
    2: { m: 3, c: 5 },
    3: { m: 2, c: 0 },
    4: { m: 3000, c: 5000 }
  };

  const soalItems = document.querySelectorAll('.soal-item');
  const btnPeriksa = document.getElementById('periksa-latihan');
  const btnTampilkan = document.getElementById('tampilkan-jawaban');
  const btnReset = document.getElementById('reset-latihan');
  const btnKirim = document.getElementById('kirim-ke-guru');
  const btnSalin = document.getElementById('salin-laporan');
  const skorEl = document.getElementById('nilai-skor');
  const laporanDiv = document.getElementById('laporan-kirim');
  const teksLaporan = document.getElementById('teks-laporan');

  // Utility: baca angka dari input (mendukung desimal dan pecahan)
  function bacaAngka(str) {
    const s = str.trim().replace(/,/g, '.').replace(/−/g, '-');
    if (s.includes('/')) {
      const parts = s.split('/');
      return parseFloat(parts[0]) / parseFloat(parts[1]);
    }
    return parseFloat(s);
  }

  // Tampilkan feedback pada satu soal
  function beriFeedback(item, benar) {
    const fb = item.querySelector('.feedback-soal');
    if (benar) {
      fb.innerHTML = '<span style="color:green;font-weight:bold;">✓ Benar</span>';
      fb.style.borderLeft = '5px solid green';
    } else {
      fb.innerHTML = '<span style="color:red;font-weight:bold;">✗ Salah</span>';
      fb.style.borderLeft = '5px solid red';
    }
    fb.style.paddingLeft = '10px';
  }

  // Reset feedback semua soal
  function resetFeedback() {
    document.querySelectorAll('.feedback-soal').forEach(el => {
      el.innerHTML = '';
      el.style.borderLeft = 'none';
      el.style.paddingLeft = '0';
    });
  }

  // Hitung skor
  function hitungSkor() {
    let benar = 0;
    soalItems.forEach(item => {
      const no = parseInt(item.dataset.no, 10);
      const jawab = JAWABAN[no];
      const inputM = item.querySelector('.input-m');
      const inputC = item.querySelector('.input-c');
      const m = inputM ? bacaAngka(inputM.value) : NaN;
      const c = inputC ? bacaAngka(inputC.value) : NaN;

      let ok = false;
      if (no === 1) {
        // hanya m
        ok = !isNaN(m) && Math.abs(m - jawab.m) < 0.01;
      } else if (no === 2 || no === 3 || no === 4) {
        // m dan c
        ok = !isNaN(m) && !isNaN(c) && Math.abs(m - jawab.m) < 0.01 && Math.abs(c - jawab.c) < 0.01;
      }
      if (ok) benar++;
      beriFeedback(item, ok);
    });
    skorEl.textContent = benar;
    return benar;
  }

  // Tampilkan jawaban benar
  function tampilkanJawaban() {
    soalItems.forEach(item => {
      const no = parseInt(item.dataset.no, 10);
      const jawab = JAWABAN[no];
      const inputM = item.querySelector('.input-m');
      const inputC = item.querySelector('.input-c');
      if (inputM) inputM.value = jawab.m;
      if (inputC) inputC.value = jawab.c;
    });
    hitungSkor();
  }

  // Reset semua input dan feedback
  function resetLatihan() {
    document.querySelectorAll('.input-m, .input-c').forEach(inp => {
      inp.value = '';
    });
    resetFeedback();
    skorEl.textContent = '0';
    laporanDiv.style.display = 'none';
  }

  // Kirim ke guru: menyusun laporan dan menyalin ke clipboard / membuka WhatsApp
  function kirimKeGuru() {
    const benar = parseInt(skorEl.textContent, 10);
    const total = soalItems.length;
    let rincian = [];
    soalItems.forEach(item => {
      const no = item.dataset.no;
      const inputM = item.querySelector('.input-m');
      const inputC = item.querySelector('.input-c');
      const jawabM = inputM ? inputM.value || '(kosong)' : '-';
      const jawabC = inputC ? inputC.value || '(kosong)' : '-';
      const benarSoal = item.querySelector('.feedback-soal').innerHTML.includes('✓');
      rincian.push(`Soal ${no}: m = ${jawabM}, c = ${jawabC} → ${benarSoal ? 'Benar' : 'Salah'}`);
    });

    const laporan = `=== LAPORAN HASIL LATIHAN ===\nSkor: ${benar} / ${total}\n\n` + rincian.join('\n');
    teksLaporan.value = laporan;
    laporanDiv.style.display = 'block';

    // Opsi tambahan: langsung salin ke clipboard
    navigator.clipboard.writeText(laporan).then(() => {
      // tidak perlu notifikasi, tapi bisa ditambahkan
    }).catch(() => {
      // fallback
    });
  }

  // Event listeners
  if (btnPeriksa) {
    btnPeriksa.addEventListener('click', hitungSkor);
  }
  if (btnTampilkan) {
    btnTampilkan.addEventListener('click', tampilkanJawaban);
  }
  if (btnReset) {
    btnReset.addEventListener('click', resetLatihan);
  }
  if (btnKirim) {
    btnKirim.addEventListener('click', kirimKeGuru);
  }
  if (btnSalin) {
    btnSalin.addEventListener('click', function () {
      const teks = teksLaporan.value;
      navigator.clipboard.writeText(teks).then(() => {
        alert('Laporan berhasil disalin ke clipboard!');
      }).catch(() => {
        alert('Gagal menyalin, silakan salin manual.');
      });
    });
  }

  // Inisialisasi: set skor 0 dan sembunyikan laporan
  if (skorEl) skorEl.textContent = '0';
  if (laporanDiv) laporanDiv.style.display = 'none';
})();
