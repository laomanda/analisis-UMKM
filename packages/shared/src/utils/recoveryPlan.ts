import type { CheckupInput } from '../types/checkup.types';
import type { AreaKey, ScoringResult } from '../types/scoring.types';
import type { RecoveryDay, RecoveryPlan } from '../types/recovery.types';

// ─── 7-Day Templates ─────────────────────────────────────────────────────────

const moneyPlan = (): RecoveryDay[] => [
  {
    day: 1,
    title: 'Catat uang masuk dan keluar hari ini',
    description: 'Mulai dari yang paling sederhana: tulis apa yang masuk dan apa yang keluar hari ini.',
    actionItems: [
      'Tulis semua pemasukan dari penjualan hari ini',
      'Tulis semua biaya yang keluar hari ini',
      'Pisahkan uang pribadi dan uang usaha meski hanya pakai amplop berbeda',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'money',
  },
  {
    day: 2,
    title: 'Cek biaya yang paling sering muncul',
    description: 'Lihat pengeluaran mana yang paling besar dan paling sering. Biasanya di situlah modal tersedot.',
    actionItems: [
      'Cek biaya bahan baku atau stok yang keluar minggu ini',
      'Catat ongkos kecil seperti plastik, ongkir, atau biaya lain',
      'Tandai biaya yang menurutmu bisa dikurangi minggu depan',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'money',
  },
  {
    day: 3,
    title: 'Hitung sisa uang usaha hari ini',
    description: 'Coba kurangi total pemasukan dengan total pengeluaran. Ini angka paling penting yang jarang dicek.',
    actionItems: [
      'Jumlahkan semua pemasukan 2 hari terakhir',
      'Kurangi dengan semua pengeluaran 2 hari terakhir',
      'Catat hasilnya — ini untung bersihmu sementara',
      'Tandai produk yang marginnya paling aman',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'money',
  },
  {
    day: 4,
    title: 'Cek harga produk utamamu',
    description: 'Pastikan harga jualmu masih menutupi biaya dan menyisakan untung yang layak.',
    actionItems: [
      'Pilih 1–2 produk yang paling sering kamu jual',
      'Hitung biaya untuk membuat atau beli satu produk itu',
      'Bandingkan dengan harga jualmu sekarang',
      'Kalau marjinnya tipis, tandai untuk dipertimbangkan ulang',
    ],
    estimatedTime: '30 menit',
    focusAreaKey: 'money',
  },
  {
    day: 5,
    title: 'Buat catatan uang harian yang sederhana',
    description: 'Tidak perlu aplikasi rumit. Kertas, notes HP, atau grup WA khusus pun sudah cukup.',
    actionItems: [
      'Tentukan satu cara mencatat yang paling mudah bagimu',
      'Coba pakai selama hari ini',
      'Catat semua transaksi tanpa terkecuali',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'money',
  },
  {
    day: 6,
    title: 'Bandingkan pemasukan dan pengeluaran 5 hari ini',
    description: 'Lihat pola dari catatan yang sudah kamu buat. Ada yang mengejutkan?',
    actionItems: [
      'Baca ulang catatan 5 hari terakhir',
      'Tandai hari dengan pemasukan paling besar',
      'Tandai biaya yang terasa tidak perlu',
      'Catat satu hal yang ingin kamu ubah minggu depan',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'money',
  },
  {
    day: 7,
    title: 'Evaluasi ringan dan rencana minggu depan',
    description: 'Selamat sudah sampai hari 7. Sekarang saatnya lihat hasil dan rencanakan langkah berikutnya.',
    actionItems: [
      'Hitung total untung bersih minggu ini',
      'Bandingkan dengan perkiraanmu sebelumnya',
      'Tentukan satu kebiasaan uang yang mau kamu teruskan',
      'Coba scan ulang usaha kamu untuk melihat apakah skor membaik',
    ],
    estimatedTime: '30 menit',
    focusAreaKey: 'money',
  },
];

const stockPlan = (): RecoveryDay[] => [
  {
    day: 1,
    title: 'Cek stok yang ada sekarang',
    description: 'Luangkan waktu untuk melihat apa yang sedang ada di stok. Ini langkah pertama yang paling penting.',
    actionItems: [
      'Tulis semua produk yang kamu punya sekarang',
      'Pisahkan produk yang sering laku dan yang jarang laku',
      'Tandai produk yang sudah lama tidak terjual',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'stock',
  },
  {
    day: 2,
    title: 'Fokus pada produk paling laku',
    description: 'Produk terlaris adalah kekuatan utamamu. Pastikan stoknya selalu cukup.',
    actionItems: [
      'Tulis 3 produk yang paling sering terjual',
      'Cek apakah stok produk ini aman untuk minggu depan',
      'Pertimbangkan untuk menambah stok produk ini lebih dahulu dari yang lain',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'stock',
  },
  {
    day: 3,
    title: 'Rencanakan cara habiskan stok lambat',
    description: 'Stok yang diam = modal yang tertahan. Coba cara ringan untuk menggerakkannya.',
    actionItems: [
      'Pilih 1–2 produk yang paling lama tidak terjual',
      'Buat bundling sederhana: produk lambat + produk laku',
      'Atau turunkan harga sedikit untuk menggerakkannya dulu',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'stock',
  },
  {
    day: 4,
    title: 'Hentikan restock produk yang lambat laku',
    description: 'Sebelum tambah stok baru, habiskan dulu yang lama. Modal tidak perlu terjebak.',
    actionItems: [
      'Tandai produk yang tidak akan kamu restock dulu',
      'Buat daftar produk prioritas untuk diisi ulang',
      'Pastikan restock hanya untuk produk yang terbukti laku',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'stock',
  },
  {
    day: 5,
    title: 'Coba tawarkan bundling ke pelanggan',
    description: 'Bundling adalah cara ringan menghabiskan stok tanpa terkesan diskon besar-besaran.',
    actionItems: [
      'Buat 1 paket bundling dari produk lambat + produk laku',
      'Tawarkan ke pembeli hari ini lewat WA atau langsung',
      'Catat respons pelanggan',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'stock',
  },
  {
    day: 6,
    title: 'Evaluasi pergerakan stok 5 hari ini',
    description: 'Lihat mana yang bergerak, mana yang masih diam. Ini data berharga untuk keputusan stok berikutnya.',
    actionItems: [
      'Cek stok yang sudah terjual 5 hari ini',
      'Bandingkan dengan minggu sebelumnya jika bisa',
      'Tandai produk yang mulai bergerak setelah bundling',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'stock',
  },
  {
    day: 7,
    title: 'Rencanakan stok minggu depan',
    description: 'Berdasarkan apa yang kamu pelajari minggu ini, buat keputusan stok yang lebih tepat.',
    actionItems: [
      'Tentukan produk apa yang perlu diisi ulang minggu depan',
      'Tentukan produk apa yang tidak perlu ditambah dulu',
      'Catat pelajaran terpenting dari minggu ini',
      'Pertimbangkan scan ulang untuk melihat perubahan skormu',
    ],
    estimatedTime: '30 menit',
    focusAreaKey: 'stock',
  },
];

const customerPlan = (): RecoveryDay[] => [
  {
    day: 1,
    title: 'Catat komplain yang pernah kamu terima',
    description: 'Komplain bukan musuh. Ini informasi gratis tentang apa yang perlu diperbaiki.',
    actionItems: [
      'Ingat dan tulis 3 komplain terakhir dari pelanggan',
      'Tulis juga apa yang sudah kamu lakukan meresponsnya',
      'Tandai mana yang paling sering muncul',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'customer',
  },
  {
    day: 2,
    title: 'Hubungi 2–3 pelanggan lama',
    description: 'Pelanggan lama yang tidak balik bisa jadi karena mereka lupa, bukan karena kecewa.',
    actionItems: [
      'Pilih 2–3 pelanggan yang sudah lama tidak beli',
      'Kirim pesan sapaan singkat dan tulus',
      'Tidak perlu langsung jualan, cukup tanya kabar atau info produk baru',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'customer',
  },
  {
    day: 3,
    title: 'Minta satu feedback ringan dari pembeli',
    description: 'Feedback tidak harus formal. Satu pertanyaan sederhana sudah cukup.',
    actionItems: [
      'Setelah ada yang beli hari ini, tanya: "Ada yang kurang dari pesanan kamu?"',
      'Catat jawabannya',
      'Jangan langsung defensif, dengarkan dulu',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'customer',
  },
  {
    day: 4,
    title: 'Perbaiki satu hal kecil dari pengalaman pelanggan',
    description: 'Tidak perlu ubah segalanya. Satu perubahan kecil yang konsisten sudah berdampak.',
    actionItems: [
      'Pilih satu komplain yang paling sering muncul',
      'Buat perubahan kecil untuk mengatasinya hari ini',
      'Contoh: kemasan lebih rapi, respons lebih cepat, atau penjelasan produk lebih jelas',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'customer',
  },
  {
    day: 5,
    title: 'Buat pesan follow-up untuk pembeli kemarin',
    description: 'Follow-up ringan membuat pelanggan merasa dihargai dan cenderung balik lagi.',
    actionItems: [
      'Kirim pesan ke pembeli kemarin: "Gimana produknya, kak?"',
      'Kalau ada komplain, tanggapi dengan cepat dan ramah',
      'Kalau positif, simpan sebagai testimoni',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'customer',
  },
  {
    day: 6,
    title: 'Evaluasi kepuasan pelanggan minggu ini',
    description: 'Lihat respons yang kamu dapat dari pelanggan selama 5 hari ini.',
    actionItems: [
      'Baca ulang semua feedback dan respons yang masuk',
      'Hitung berapa yang positif dan berapa yang perlu diperbaiki',
      'Catat satu hal yang akan kamu ubah minggu depan',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'customer',
  },
  {
    day: 7,
    title: 'Rencanakan cara jaga pelanggan minggu depan',
    description: 'Pelanggan setia dibangun dari kebiasaan kecil yang konsisten.',
    actionItems: [
      'Tentukan satu cara rutin kamu jaga hubungan dengan pelanggan',
      'Buat template pesan follow-up yang mudah dikirim ulang',
      'Catat nama 3 pelanggan yang paling loyal untuk dijaga',
      'Pertimbangkan scan ulang untuk melihat perubahan skormu',
    ],
    estimatedTime: '30 menit',
    focusAreaKey: 'customer',
  },
];

const dailySalesPlan = (): RecoveryDay[] => [
  {
    day: 1,
    title: 'Catat penjualan hari ini per waktu',
    description: 'Mulai rekam kapan pesanan masuk. Data sederhana ini akan membantumu banyak.',
    actionItems: [
      'Tandai waktu setiap pesanan masuk hari ini (pagi, siang, sore, malam)',
      'Catat dari mana pesanan datang (online, offline, WA, marketplace)',
      'Hitung total pesanan hari ini',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'dailySales',
  },
  {
    day: 2,
    title: 'Cek channel jualan mana yang paling aktif',
    description: 'Fokuskan energimu ke channel yang paling banyak menghasilkan pesanan.',
    actionItems: [
      'Lihat dari catatan kemarin, channel mana yang paling banyak pesanannya',
      'Bandingkan channel online vs offline',
      'Catat channel yang paling minim hasilnya',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'dailySales',
  },
  {
    day: 3,
    title: 'Upload konten di jam paling ramai',
    description: 'Posting di waktu yang tepat jauh lebih efektif daripada posting lebih sering tapi di waktu sepi.',
    actionItems: [
      'Dari data 2 hari, tentukan jam paling ramai pesanan masuk',
      'Upload foto produk atau info promo di jam itu',
      'Catat hasilnya — apakah ada pesanan lebih banyak?',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'dailySales',
  },
  {
    day: 4,
    title: 'Coba satu taktik baru di channel yang sepi',
    description: 'Kalau satu channel jarang menghasilkan, coba perbaikan kecil sebelum menyerah.',
    actionItems: [
      'Pilih channel yang paling sepi dari catatan kamu',
      'Upload satu konten berbeda di channel itu (foto, video pendek, atau cerita)',
      'Catat apakah ada perubahan respons hari ini',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'dailySales',
  },
  {
    day: 5,
    title: 'Bandingkan hari ramai dan hari sepi',
    description: 'Ada pola yang tersembunyi di balik data jualan harianmu.',
    actionItems: [
      'Dari catatan 4 hari, tandai hari dengan jualan terbanyak',
      'Apa yang kamu lakukan berbeda di hari itu?',
      'Ulangi hal yang sama di hari ini',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'dailySales',
  },
  {
    day: 6,
    title: 'Evaluasi pola jualan selama 5 hari',
    description: 'Kamu sudah punya data cukup untuk mulai melihat pola yang berguna.',
    actionItems: [
      'Lihat data 5 hari dan buat ringkasan singkat',
      'Hari apa yang paling ramai? Jam berapa? Channel mana?',
      'Catat satu kebiasaan baru yang ingin kamu terapkan',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'dailySales',
  },
  {
    day: 7,
    title: 'Buat jadwal jualan sederhana untuk minggu depan',
    description: 'Berjualan dengan rencana jauh lebih tenang dan hasilnya lebih terukur.',
    actionItems: [
      'Tentukan jam-jam aktif berjualan minggu depan',
      'Rencanakan 3–4 konten yang akan kamu upload',
      'Catat satu channel yang akan kamu fokuskan',
      'Pertimbangkan scan ulang untuk melihat perubahan skormu',
    ],
    estimatedTime: '30 menit',
    focusAreaKey: 'dailySales',
  },
];

const promoPlan = (): RecoveryDay[] => [
  {
    day: 1,
    title: 'Catat semua promo yang sedang berjalan',
    description: 'Sebelum buat promo baru, lihat dulu apa yang sudah ada. Kadang promo lama masih bisa dioptimalkan.',
    actionItems: [
      'Tulis semua promo yang sedang aktif sekarang',
      'Catat berapa diskon atau keuntungan yang kamu tawarkan',
      'Tandai promo yang menurutmu paling menarik untuk pembeli',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'promo',
  },
  {
    day: 2,
    title: 'Hitung margin produk yang kamu promosikan',
    description: 'Promo yang bagus adalah yang menarik pembeli tanpa membuat untungmu hilang.',
    actionItems: [
      'Pilih 1–2 produk yang sedang kamu promo',
      'Hitung biayanya dan bandingkan dengan harga promo',
      'Pastikan masih ada untung meski kecil',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'promo',
  },
  {
    day: 3,
    title: 'Hentikan promo yang membuat rugi',
    description: 'Promo rugi hanya boleh untuk jangka sangat pendek. Lebih baik hentikan dan ganti strategi.',
    actionItems: [
      'Dari hitungan kemarin, tandai promo yang margin-nya negatif',
      'Putuskan untuk menghentikan atau menyesuaikan promo itu',
      'Ganti dengan promo yang lebih masuk akal secara untung',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'promo',
  },
  {
    day: 4,
    title: 'Buat promo yang sehat untuk produk margin aman',
    description: 'Produk dengan margin baik adalah kandidat terbaik untuk promo karena masih menyisakan untung.',
    actionItems: [
      'Pilih produk dengan margin paling aman dari catatanmu',
      'Buat promo sederhana: diskon kecil, gratis ongkir, atau bonus kecil',
      'Tawarkan ke pelanggan hari ini',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'promo',
  },
  {
    day: 5,
    title: 'Cek respons promo baru',
    description: 'Lihat apakah promo yang kamu buat kemarin memberikan hasil.',
    actionItems: [
      'Catat berapa pesanan yang masuk dari promo baru',
      'Tanya 1–2 pembeli dari mana mereka tahu tentang promo itu',
      'Bandingkan dengan sebelum ada promo',
    ],
    estimatedTime: '15 menit',
    focusAreaKey: 'promo',
  },
  {
    day: 6,
    title: 'Evaluasi semua promo minggu ini',
    description: 'Promo yang efektif adalah yang membawa pembeli tanpa menguras untung.',
    actionItems: [
      'Hitung total pesanan yang masuk dari promo minggu ini',
      'Bandingkan dengan sebelum promo',
      'Tandai promo mana yang paling efektif',
    ],
    estimatedTime: '20 menit',
    focusAreaKey: 'promo',
  },
  {
    day: 7,
    title: 'Rencanakan strategi promo bulan depan',
    description: 'Promo yang direncanakan lebih menguntungkan daripada promo dadakan.',
    actionItems: [
      'Tentukan kapan kamu akan promo bulan depan',
      'Pilih produk yang akan dipromo berdasarkan data minggu ini',
      'Pastikan margin tetap aman sebelum buat promo',
      'Pertimbangkan scan ulang untuk melihat perubahan skormu',
    ],
    estimatedTime: '30 menit',
    focusAreaKey: 'promo',
  },
];

// ─── Plan Templates ───────────────────────────────────────────────────────────

const planByArea: Record<AreaKey, { title: string; description: string; days: () => RecoveryDay[] }> = {
  money: {
    title: 'Rapikan aliran uang usaha',
    description: 'Fokus utama minggu ini adalah membuat omzet, biaya, dan sisa uang usaha lebih mudah dibaca dan dipantau.',
    days: moneyPlan,
  },
  stock: {
    title: 'Bersihkan stok yang menahan modal',
    description: 'Fokus utama minggu ini adalah melihat produk mana yang cepat laku dan mana yang membuat modal tertahan.',
    days: stockPlan,
  },
  customer: {
    title: 'Jaga pelanggan agar mau kembali',
    description: 'Fokus utama minggu ini adalah memahami komplain, memperbaiki pengalaman pelanggan, dan mendorong pelanggan lama beli lagi.',
    days: customerPlan,
  },
  dailySales: {
    title: 'Baca pola jualan harian',
    description: 'Fokus utama minggu ini adalah melihat kapan jualan ramai, kapan sepi, dan channel mana yang paling membantu.',
    days: dailySalesPlan,
  },
  promo: {
    title: 'Rapikan promo agar tidak bocor untung',
    description: 'Fokus utama minggu ini adalah memastikan promo menarik pembeli tanpa membuat untung terlalu tipis.',
    days: promoPlan,
  },
};

// ─── Context Note Builder ─────────────────────────────────────────────────────

function buildContextNote(primaryLeakKey: AreaKey, input: CheckupInput, scoring: ScoringResult): string {
  const primaryArea = scoring.areas.find((a) => a.key === primaryLeakKey);
  const pct = primaryArea?.percentage;

  if (primaryLeakKey === 'stock' && input.slowMovingProduct) {
    return `Fokus stok bisa dimulai dari produk yang kamu sebutkan: "${input.slowMovingProduct}".`;
  }

  if (primaryLeakKey === 'money') {
    const rev = input.weeklyRevenue;
    const cost = input.weeklyCost;
    if (rev > 0 && cost > 0) {
      const profit = rev - cost;
      const sign = profit >= 0 ? '+' : '';
      return `Mulai dari membandingkan omzet dan biaya minggu ini. Selisihnya saat ini ${sign}Rp ${profit.toLocaleString('id-ID')} — angka ini penting untuk dipantau tiap hari.`;
    }
    return 'Mulai dari mencatat omzet dan biaya harian agar sisa uang lebih mudah terbaca.';
  }

  if (primaryLeakKey === 'promo' && input.promoUsage === 'sering') {
    return 'Karena kamu cukup sering memakai promo, minggu ini fokusnya memastikan setiap promo tetap menyisakan untung.';
  }

  if (primaryLeakKey === 'customer' && input.complaintLevel === 'banyak') {
    return 'Ada cukup banyak komplain yang masuk. Minggu ini fokusnya adalah memahami akar masalahnya dan perbaiki satu per satu.';
  }

  if (primaryLeakKey === 'dailySales' && input.weeklySalesCondition === 'sepi') {
    return 'Jualan sedang terasa sepi. Minggu ini kita cari tahu kapan waktu terbaik berjualan dan channel mana yang paling efektif.';
  }

  if (pct !== undefined) {
    return `Berdasarkan hasil scan terakhir, area ini berada di ${pct}% — menjadi prioritas pertama untuk dirapikan minggu ini.`;
  }

  return 'Berdasarkan hasil scan terakhir, area ini menjadi prioritas pertama untuk dirapikan.';
}

// ─── Generator ───────────────────────────────────────────────────────────────

type GenerateRecoveryPlanArgs = {
  primaryLeakKey: AreaKey;
  leakAreaKeys: AreaKey[];
  input: CheckupInput;
  scoring: ScoringResult;
};

export function generateRecoveryPlan({
  primaryLeakKey,
  leakAreaKeys,
  input,
  scoring,
}: GenerateRecoveryPlanArgs): RecoveryPlan {
  const planTemplate = planByArea[primaryLeakKey];

  // Supporting: all leak areas except the primary, max 2
  const supportingFocusAreaKeys = leakAreaKeys
    .filter((k) => k !== primaryLeakKey)
    .slice(0, 2) as AreaKey[];

  const contextNote = buildContextNote(primaryLeakKey, input, scoring);

  return {
    primaryFocusAreaKey: primaryLeakKey,
    supportingFocusAreaKeys: supportingFocusAreaKeys.length > 0 ? supportingFocusAreaKeys : undefined,
    title: planTemplate.title,
    description: planTemplate.description,
    contextNote,
    days: planTemplate.days(),
  };
}
