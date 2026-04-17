function updateJam() {
  const sekarang = new Date();

  // 1. LOGIKA JAM DIGITAL
  let h = sekarang.getHours();
  let m = sekarang.getMinutes();
  let s = sekarang.getSeconds();

  // Tambah angka 0 di depan jika satuan
  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  // Masukkan ke HTML
  document.getElementById("jam").innerText = h + ":" + m + ":" + s;

  // 2. LOGIKA TANGGAL & WETON
  const hariIndo = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
  ];
  const bulanIndo = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const pasaranJawa = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];

  // Rumus Weton: 17 April 2026 adalah Jumat Kliwon
  // Kita gunakan referensi 1 Januari 2024 (Senin Pahing)
  const tglReferensi = new Date("2024-01-01");
  const selisihMili = sekarang - tglReferensi;
  const selisihHari = Math.floor(selisihMili / (1000 * 60 * 60 * 24));

  // Pahing adalah indeks 1 di pasaranJawa kita
  let indexWeton = (1 + selisihHari) % 5;
  if (indexWeton < 0) indexWeton += 5; // Jaga-jaga jika angka negatif

  let namaHari = hariIndo[sekarang.getDay()];
  let weton = pasaranJawa[indexWeton];
  let tgl = sekarang.getDate();
  let bln = bulanIndo[sekarang.getMonth()];
  let thn = sekarang.getFullYear();

  // Tampilkan Tanggal + Weton
  document.getElementById("tanggal").innerText =
    namaHari + " " + weton + ", " + tgl + " " + bln + " " + thn;
}

// Jalankan setiap detik
setInterval(updateJam, 1000);

// Panggil pertama kali agar tidak kosong
updateJam();
