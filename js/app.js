// Menu lipat untuk ponsel. Tanpa JavaScript, menu tetap tampil.
document.documentElement.classList.add('js');
const tombolMenu = document.querySelector('.btn-menu');
const menu = document.getElementById('menu');

function aturMenu(buka) {
  tombolMenu.setAttribute('aria-expanded', String(buka));
  menu.classList.toggle('buka', buka);
}

tombolMenu.addEventListener('click', () =>
  aturMenu(tombolMenu.getAttribute('aria-expanded') !== 'true')
);

menu.addEventListener('click', e => {
  if (e.target.closest('a')) aturMenu(false);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('buka')) {
    aturMenu(false);
    tombolMenu.focus();
  }
});

// Kamus cadangan agar tetap berjalan mulus saat dibuka langsung via file:// tanpa server
const KAMUS_CADANGAN = {
  id: {
  "judulTab": "Pendaftaran Seminar Nasional Teknologi Inklusif 2026",
  "lewati": "Lewati ke konten utama",
  "logoTeks": "SemNas TI 2026",
  "menu": "Menu",
  "menuUtama": "Menu utama",
  "navInfo": "Informasi",
  "navPembicara": "Pembicara",
  "navDaftar": "Pendaftaran",
  "bahasa": "Bahasa",
  "judul": "Seminar Nasional: Merancang Teknologi Inklusif untuk Semua",
  "subjudul": "Membangun ekosistem digital yang aksesibel, responsif, dan ramah pengguna lintas perangkat.",
  "rincian": "Rincian Acara",
  "labelTanggal": "Tanggal",
  "labelLokasi": "Lokasi",
  "lokasi": "Aula Utama Kampus, Banjarmasin",
  "labelBiaya": "Biaya pendaftaran",
  "ajakan": "Daftar Sekarang",
  "judulPembicara": "Narasumber Utama",
  "pembicara1Nama": "Dr. Rina Kusumawardani, M.Kom.",
  "pembicara1Instansi": "Peneliti Aksesibilitas Web — Universitas Nusantara",
  "alt1": "Foto potret Dr. Rina Kusumawardani, M.Kom.",
  "topik1": "Standar WCAG 2.1 & Audit Teknologi Bantu",
  "pembicara2Nama": "Budi Santoso, S.T., M.Sc.",
  "pembicara2Instansi": "Principal UI/UX Architect — PT Digital Inklusi",
  "alt2": "Foto potret Budi Santoso, S.T., M.Sc.",
  "topik2": "Strategi Desain Mobile-First & Antarmuka Adaptif",
  "pembicara3Nama": "Ayu Lestari Pratama, M.T.",
  "pembicara3Instansi": "Lead Frontend Engineer — Studio Karya Global",
  "alt3": "Foto potret Ayu Lestari Pratama, M.T.",
  "topik3": "Arsitektur Internasionalisasi (i18n) Aplikasi Modern",
  "judulForm": "Formulir Pendaftaran Peserta",
  "wajib": "Semua kolom bertanda wajib diisi dengan benar.",
  "nama": "Nama lengkap",
  "email": "Alamat email",
  "ponsel": "Nomor ponsel",
  "instansi": "Asal instansi / universitas",
  "sesi": "Pilihan sesi seminar",
  "pilihSesi": "-- Pilih sesi yang diikuti --",
  "pagi": "Sesi Pagi (08.30 – 12.00 WITA)",
  "siang": "Sesi Siang (13.30 – 16.30 WITA)",
  "kirim": "Kirim Pendaftaran",
  "kontak": "Kontak panitia penyelenggara:",
  "alamatPanitia": "Panitia SemNas TI 2026 • Gedung FTI Lt. 2 • panitia@semnas-ti.ac.id",
  "errWajib": "Isian ini wajib diisi.",
  "errEmail": "Format email belum benar, contoh: budi.santoso@kampus.ac.id",
  "errPonsel": "Masukkan 9 sampai 15 angka yang valid, contoh: 081234567890",
  "sukses": "Terima kasih, {nama}! Pendaftaran Anda untuk Seminar Nasional 2026 telah berhasil dicatat."
},
  en: {
  "judulTab": "Inclusive Technology National Seminar 2026 Registration",
  "lewati": "Skip to main content",
  "logoTeks": "NatSem IT 2026",
  "menu": "Menu",
  "menuUtama": "Main menu",
  "navInfo": "Information",
  "navPembicara": "Speakers",
  "navDaftar": "Registration",
  "bahasa": "Language",
  "judul": "National Seminar: Designing Inclusive Technology for Everyone",
  "subjudul": "Building an accessible, responsive, and user-friendly digital ecosystem across all devices.",
  "rincian": "Event Details",
  "labelTanggal": "Date",
  "labelLokasi": "Venue",
  "lokasi": "Main Campus Auditorium, Banjarmasin",
  "labelBiaya": "Registration fee",
  "ajakan": "Register Now",
  "judulPembicara": "Keynote Speakers",
  "pembicara1Nama": "Dr. Rina Kusumawardani, M.Kom.",
  "pembicara1Instansi": "Web Accessibility Researcher — Nusantara University",
  "alt1": "Portrait photo of Dr. Rina Kusumawardani, M.Kom.",
  "topik1": "WCAG 2.1 Standards & Assistive Technology Audits",
  "pembicara2Nama": "Budi Santoso, S.T., M.Sc.",
  "pembicara2Instansi": "Principal UI/UX Architect — PT Digital Inklusi",
  "alt2": "Portrait photo of Budi Santoso, S.T., M.Sc.",
  "topik2": "Mobile-First Design Strategy & Adaptive Interfaces",
  "pembicara3Nama": "Ayu Lestari Pratama, M.T.",
  "pembicara3Instansi": "Lead Frontend Engineer — Studio Karya Global",
  "alt3": "Portrait photo of Ayu Lestari Pratama, M.T.",
  "topik3": "Internationalization (i18n) Architecture for Modern Apps",
  "judulForm": "Participant Registration Form",
  "wajib": "All fields are required to be filled out accurately.",
  "nama": "Full name",
  "email": "Email address",
  "ponsel": "Mobile phone number",
  "instansi": "Institution / University",
  "sesi": "Seminar session",
  "pilihSesi": "-- Select a session --",
  "pagi": "Morning Session (08:30 – 12:00 WITA)",
  "siang": "Afternoon Session (13:30 – 16:30 WITA)",
  "kirim": "Submit Registration",
  "kontak": "Organizing committee contact:",
  "alamatPanitia": "NatSem IT 2026 Committee • FTI Building 2nd Floor • panitia@semnas-ti.ac.id",
  "errWajib": "This field is required.",
  "errEmail": "Please enter a valid email address, e.g. budi.santoso@kampus.ac.id",
  "errPonsel": "Please enter 9 to 15 valid digits, e.g. 081234567890",
  "sukses": "Thank you, {nama}! Your registration for the 2026 National Seminar has been successfully recorded."
}
};

// Internasionalisasi: memuat lang/id.json dan lang/en.json (dengan fallback otomatis)
const pilihBahasa = document.getElementById('bahasa');
const formulir = document.getElementById('formulir');
const statusPesan = document.getElementById('status');
const isian = [...formulir.querySelectorAll('input, select')];
let kamus = KAMUS_CADANGAN.id;
let namaTerdaftar = '';

function formatLokal(kode) {
  const locale = kode === 'id' ? 'id-ID' : 'en-US';
  const tanggal = document.getElementById('tanggal');
  tanggal.textContent = new Intl.DateTimeFormat(locale, {
    dateStyle: 'full',
    timeZone: 'UTC'
  }).format(new Date(tanggal.dateTime));

  const biaya = document.getElementById('biaya');
  biaya.textContent = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(biaya.dataset.nilai);
}

function tampilkanPesan() {
  isian.forEach(el => {
    const kunciGalat = el.dataset.galat || '';
    document.getElementById(el.id + '-galat').textContent = kamus[kunciGalat] ?? '';
  });
  statusPesan.textContent = namaTerdaftar
    ? (kamus.sukses ?? '').replace('{nama}', () => namaTerdaftar)
    : '';
}

async function gantiBahasa(kode) {
  try {
    const respons = await fetch(`lang/${kode}.json`);
    if (!respons.ok) throw new Error(respons.status);
    kamus = await respons.json();
  } catch {
    // Jika dibuka lewat file:// (tanpa server), gunakan kamus cadangan
    kamus = KAMUS_CADANGAN[kode] ?? KAMUS_CADANGAN.id;
  }

  document.documentElement.lang = kode;
  pilihBahasa.value = kode;
  if (kamus.judulTab) document.title = kamus.judulTab;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (kamus[el.dataset.i18n]) el.textContent = kamus[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    if (kamus[el.dataset.i18nAlt]) el.alt = kamus[el.dataset.i18nAlt];
  });
  document.querySelectorAll('[data-i18n-label]').forEach(el => {
    if (kamus[el.dataset.i18nLabel]) el.setAttribute('aria-label', kamus[el.dataset.i18nLabel]);
  });

  formatLokal(kode);
  tampilkanPesan();
  try {
    localStorage.setItem('bahasa', kode);
  } catch {}
}

// Validasi: mengembalikan kunci pesan galat, atau '' bila benar
function periksa(el) {
  const nilai = el.value.trim();
  if (!nilai) return 'errWajib';
  if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nilai)) return 'errEmail';
  if (el.type === 'tel' && !/^\+?\d{9,15}$/.test(nilai.replace(/[\s-]/g, ''))) return 'errPonsel';
  return '';
}

formulir.addEventListener('submit', e => {
  e.preventDefault();
  isian.forEach(el => {
    el.dataset.galat = periksa(el);
    el.setAttribute('aria-invalid', String(Boolean(el.dataset.galat)));
  });

  const salah = isian.find(el => el.dataset.galat);
  namaTerdaftar = salah ? '' : document.getElementById('nama').value.trim();
  tampilkanPesan();

  if (salah) {
    salah.focus();
  } else {
    formulir.reset();
    isian.forEach(el => {
      delete el.dataset.galat;
      el.removeAttribute('aria-invalid');
    });
    statusPesan.focus();
  }
});

pilihBahasa.addEventListener('change', e => gantiBahasa(e.target.value));

let tersimpan = 'id';
try {
  tersimpan = localStorage.getItem('bahasa') === 'en' ? 'en' : 'id';
} catch {}
gantiBahasa(tersimpan);
