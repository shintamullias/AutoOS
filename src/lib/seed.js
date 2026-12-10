// Data awal. Begitu Blob store tersambung, data ini disalin ke content.json
// dan semua perubahan berikutnya dilakukan dari /admin.
import { posts } from './seed-posts.js';

const includes = [
  'Transport AC pulang pergi dari meeting point',
  'Tiket masuk wisata',
  'Makan 1x + snack',
  'Dokumentasi foto',
  'P3K dan guide',
];
const excludes = ['Pengeluaran pribadi', 'Ojek atau sewa alat di lokasi (kalau ada)', 'Tip guide (sukarela)'];
const meetingPoint = 'Stasiun Manggarai atau Stasiun Bogor';

const itin = (spot, extra = 'Main air, foto-foto, istirahat') => [
  { time: '05.00', text: 'Kumpul di Stasiun Manggarai, cek peserta' },
  { time: '06.00', text: 'Jemput peserta di Stasiun Bogor, lanjut perjalanan' },
  { time: '09.00', text: `Tiba di area ${spot}, briefing dan pemanasan` },
  { time: '09.30', text: `Trekking menuju ${spot}` },
  { time: '11.00', text: extra },
  { time: '13.00', text: 'Makan siang' },
  { time: '15.00', text: 'Perjalanan pulang' },
  { time: '19.00', text: 'Perkiraan tiba kembali di meeting point (tergantung lalu lintas)' },
];

const faqCommon = [
  { q: 'Boleh ikut sendirian?', a: 'Boleh banget. Banyak peserta datang solo dan pulang bawa teman baru.' },
  { q: 'Gimana kalau hujan deras?', a: 'Kami cek peringatan BMKG dan kondisi jalur H-1. Kalau nggak aman, trip di-reschedule tanpa biaya dan kamu dikabari paling lambat H-1.' },
];

const d = (slug, name, group, price, region, tagline, description, difficulty, duration) => ({
  slug, name, group, price, region, tagline, description, difficulty, duration,
  meetingPoint,
  photos: [`/img/${slug}.jpg`],
  itinerary: itin(name),
  includes, excludes,
  faq: [
    { q: `Berapa harga open trip ${name}?`, a: `Rp${price.toLocaleString('id-ID')} per orang, sudah termasuk transport AC PP, tiket masuk, makan 1x + snack, dokumentasi, dan P3K.` },
    ...faqCommon,
  ],
  seoTitle: `Open Trip ${name} dari Jakarta | Transgo Buddies`,
  seoDesc: `Open trip ${name} start Jakarta, meeting point Stasiun Manggarai & Bogor. Rp${price.toLocaleString('id-ID')} sudah termasuk transport, tiket, makan, dokumentasi.`,
});

export const destinations = [
  d('lembah-purba', 'Lembah Purba', 'Air terjun megah', 570000, 'Jawa Barat', 'Lembah hijau dengan air terjun tinggi yang bikin speechless', 'Lembah Purba itu paket buat kamu yang pengen lihat air terjun besar dikelilingi tebing hijau. Jalurnya lebih panjang dari trip curug biasa, jadi cocok buat yang udah pernah trekking atau siap capek sedikit demi pemandangan yang worth it.', 'Sedang', '1 hari'),
  d('curug-pelangi', 'Curug Pelangi', 'Air terjun megah', 300000, 'Jawa Barat', 'Kalau beruntung, pelangi muncul di depan air terjun', 'Curug Pelangi terkenal karena pelangi yang sering muncul di cipratan air saat matahari cerah. Jalurnya ramah pemula, jadi cocok buat trip curug pertama kamu.', 'Mudah', '1 hari'),
  d('curug-naga', 'Curug Naga', 'Air terjun megah', 360000, 'Jawa Barat', 'Aliran air deras di antara tebing batu', 'Curug Naga punya aliran air yang deras di sela tebing batu. Seru buat yang suka suasana petualangan, dengan guide yang nemenin dari awal sampai akhir.', 'Sedang', '1 hari'),
  d('cibodas', 'Kebun Raya Cibodas & Telaga Saat', 'Hutan & curug', 300000, 'Cianjur, Jawa Barat', 'Jalan santai di hutan sejuk, cocok buat healing', 'Paket santai buat kamu yang pengen udara segar tanpa jalur berat. Jalan-jalan di hutan sejuk, foto di spot hijau, dan pulang dengan kepala lebih adem.', 'Mudah', '1 hari'),
  d('curug-cibeureum', 'Curug Cibeureum', 'Hutan & curug', 250000, 'Cianjur, Jawa Barat', 'Air terjun di kaki Gunung Gede Pangrango', 'Curug Cibeureum ada di kawasan Gunung Gede Pangrango. Jalurnya melewati hutan dan jembatan kayu, cocok buat pemula yang pengen ngerasain trekking beneran.', 'Mudah', '1 hari'),
  d('curug-walet', 'Curug Walet', 'Hutan & curug', 290000, 'Jawa Barat', 'Kolam hijau tenang di tengah hutan', 'Curug Walet punya suasana tenang dengan air hijau jernih. Pas buat main air, foto, dan istirahat dari bisingnya kota.', 'Mudah', '1 hari'),
  d('papandayan', 'Gunung Papandayan', 'Gunung & curug', 370000, 'Garut, Jawa Barat', 'Kawah aktif, hutan mati, dan padang edelweiss', 'Papandayan cocok buat pendakian pertama: jalurnya jelas, pemandangannya lengkap dari kawah berasap sampai hutan mati dan padang edelweiss.', 'Sedang', '1 hari'),
  d('gunung-luhur', 'Gunung Luhur', 'Gunung & curug', 210000, 'Lebak, Banten', 'Negeri di atas awan, paling murah di daftar kami', 'Gunung Luhur terkenal dengan lautan awan di pagi hari. Datang sebelum subuh supaya dapat awan paling tebal, dan bawa jaket karena paginya dingin.', 'Mudah', '1 hari'),
  d('curug-citambur', 'Curug Citambur', 'Gunung & curug', 340000, 'Cianjur, Jawa Barat', 'Air terjun raksasa dengan kabut tipis', 'Curug Citambur adalah salah satu air terjun tertinggi di Jawa Barat. Siap-siap basah kena cipratan, dan siapkan baju ganti.', 'Mudah', '1 hari'),
];

// Jadwal: weekend Sabtu & Minggu, weekday Senin.
const decDates = ['2026-12-12', '2026-12-13', '2026-12-14', '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-26', '2026-12-27', '2026-12-28'];
const janDates = [];
for (let day = 1; day <= 31; day++) {
  const date = `2027-01-${String(day).padStart(2, '0')}`;
  const dow = new Date(date + 'T00:00:00Z').getUTCDay();
  if (dow === 0 || dow === 1 || dow === 6) janDates.push(date);
}
const rotation = ['curug-pelangi', 'gunung-luhur', 'curug-cibeureum', 'papandayan', 'curug-naga', 'cibodas', 'lembah-purba', 'curug-walet', 'curug-citambur'];
export const departures = [...decDates, ...janDates].map((date, i) => ({
  id: `dep-${date}`,
  dest: rotation[i % rotation.length],
  date,
  quota: 15,
  seats: 15,
  status: 'buka',
}));

export const settings = {
  waNumber: '6281992471767',
  waDisplay: '0819-9247-1767',
  ctaText: 'Chat Admin via WhatsApp',
  instagram: 'https://instagram.com/opentripbogor',
  promoOn: true,
  promoText: 'Jadwal Desember & Januari udah dibuka. Slot cuma 15 kursi per trip!',
};

export const testimonials = [
  { id: 't1', name: 'Contoh testimoni', trip: 'Curug Pelangi', text: 'Ganti teks ini dengan testimoni asli peserta dari menu Testimoni di dashboard.', show: true },
];

export const seed = () => ({ settings, destinations, departures, posts, testimonials, media: [] });
