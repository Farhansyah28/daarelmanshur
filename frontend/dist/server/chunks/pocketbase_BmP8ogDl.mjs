import PocketBase from 'pocketbase';

const getPocketBaseUrl = () => {
  if (typeof window !== "undefined") {
    if (window.location.port === "3055" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.hostname.startsWith("192.168.") || window.location.hostname.startsWith("100.")) {
      return `${window.location.protocol}//${window.location.hostname}:8095`;
    }
    return "https://pb.boang.my.id";
  }
  return process.env.POCKETBASE_URL || undefined                                      || "http://pocketbase:8090";
};
const pbUrl = getPocketBaseUrl();
const pb = new PocketBase(pbUrl);
pb.autoCancellation(false);
function getFileUrl(collection, recordId, fileName) {
  if (!fileName) return "";
  const publicBaseUrl = (typeof window !== "undefined" && (window.location.port === "3055" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.hostname.startsWith("192.168.") || window.location.hostname.startsWith("100."))) ? `${window.location.protocol}//${window.location.hostname}:8095` : "https://pb.boang.my.id";
  return `${publicBaseUrl}/api/files/${collection}/${recordId}/${fileName}`;
}
async function getSiteSettings() {
  try {
    const records = await pb.collection("site_settings").getFullList();
    if (records && records.length > 0) {
      return records[0];
    }
  } catch (e) {
    console.warn("PocketBase fetch site_settings failed, using fallback:", e);
  }
  return {
    id: "default",
    site_name: "Pondok Pesantren Modern Daar El-Manshur",
    hero_headline: "Mendidik Generasi Rabbani, Berakhlaq Mulia & Berwawasan Global",
    hero_subheadline: "Pondok Pesantren Modern Daar El-Manshur Depok menyelenggarakan sistem pendidikan TMI terpadu 24 jam dengan penekanan pada Al-Qur'an, Bahasa Arab & Inggris.",
    stat_santri: "500+",
    stat_tahun: "15+",
    stat_alumni: "1,200+",
    stat_pengajar: "45+",
    phone_wa: "6281234567890",
    wa_template: "Assalamu'alaikum, saya ingin bertanya informasi pendaftaran santri baru (PSB).",
    address: "Jl. Raya Sawangan No. 45, Depok, Jawa Barat",
    instagram_handle: "daarelmanshur"
  };
}
async function getLatestPosts(limit = 3) {
  try {
    const records = await pb.collection("posts").getList(1, limit, {
      filter: 'status = "published"',
      sort: "-publish_date"
    });
    if (records.items && records.items.length > 0) {
      return records.items;
    }
  } catch (e) {
    console.warn("PocketBase fetch posts failed, using fallback:", e);
  }
  return [
    {
      id: "1",
      title: "Pendaftaran Santri Baru (PSB) Tahun Ajaran 2026/2027 Resmi Dibuka",
      slug: "pendaftaran-santri-baru-2026-2027",
      content: "<p>Pondok Pesantren Modern Daar El-Manshur Depok secara resmi membuka Penerimaan Santri Baru (PSB) untuk jenjang TMI/SMP dan SMA Terpadu. Kuota penerimaan dibatasi demi menjaga rasio pembinaan santri secara maksimal.</p><p>Pendaftaran dibuka melalui dua jalur: Jalur Prestasi Tahfidz & Jalur Tes Reguler. Calon santri dan wali santri dapat mengunduh brosur serta berkonsultasi langsung melalui panitia PSB WhatsApp.</p>",
      cover: "",
      category: "Pengumuman",
      publish_date: (/* @__PURE__ */ new Date()).toISOString(),
      status: "published"
    },
    {
      id: "2",
      title: "Wisuda Khotmil Qur'an 30 Juz Santri Akhir TMI Daar El-Manshur",
      slug: "wisuda-khotmil-quran-santri-akhir-tmi",
      content: "<p>Sebanyak 25 santri akhir TMI sukses menyelesaikan setoran hafalan Al-Qur'an 30 juz mutqin dan menerima sanad keilmuan. Acara wisuda dihadiri oleh jajaran pimpinan pondok dan wali santri penuh khidmat.</p>",
      cover: "",
      category: "Prestasi",
      publish_date: new Date(Date.now() - 864e5 * 3).toISOString(),
      status: "published"
    },
    {
      id: "3",
      title: "Kegiatan Lomba Bahasa (Language Contest) Arab & Inggris Santri Mukim",
      slug: "kegiatan-lomba-bahasa-arab-inggris-santri",
      content: "<p>Untuk meningkatkan kemampuan pidato, debat, dan drama dalam 2 bahasa internasional, Organisasi Santri Daar El-Manshur menggelar Language Contest antar asrama selama 3 hari berturut-turut.</p>",
      cover: "",
      category: "Kegiatan Santri",
      publish_date: new Date(Date.now() - 864e5 * 7).toISOString(),
      status: "published"
    }
  ];
}
async function getAllPosts() {
  try {
    const records = await pb.collection("posts").getFullList({
      sort: "-publish_date"
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn("PocketBase fetch all posts failed:", e);
  }
  return getLatestPosts(10);
}
async function getPostBySlug(slug) {
  try {
    const record = await pb.collection("posts").getFirstListItem(`slug = "${slug}"`);
    if (record) return record;
  } catch (e) {
    console.warn(`PocketBase fetch post slug "${slug}" failed:`, e);
  }
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug) || null;
}
async function getPrograms() {
  try {
    const records = await pb.collection("programs").getFullList({
      sort: "created"
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn("PocketBase fetch programs failed:", e);
  }
  return [
    {
      id: "1",
      title: "TMI / KMI Terpadu (6 Tahun & 3 Tahun)",
      badge: "تخصص",
      short_description: "Sistem kurikulum pengajaran Islam terpadu 24 jam mengadopsi pola TMI Gontor.",
      full_description: "<p>Kurikulum Tarbiyatul Mu'allimin/Mu'allimat Al-Islamiyah (TMI) mengintegrasikan ilmu Syari'ah, Bahasa Arab, Bahasa Inggris, dan Pendidikan Nasional secara seimbang dalam pengasuhan 24 jam.</p>"
    },
    {
      id: "2",
      title: "Program Tahfidzul Qur'an Mutqin",
      badge: "تحفيظ",
      short_description: "Bimbingan hafalan Al-Qur'an dengan target 30 juz berstandar sanad.",
      full_description: "<p>Program pembinaan tahfidz dengan metode talaqqi dan muroja'ah ketat bersama Huffazh berpengalaman untuk mencetak hafidz/hafidzah 30 juz mutqin.</p>"
    },
    {
      id: "3",
      title: "Language Center (Bilingual Active Environment)",
      badge: "لغة",
      short_description: "Lingkungan wajib berbahasa Arab & Inggris aktif dalam kehidupan harian santri.",
      full_description: "<p>Santri dibiasakan berkomunikasi dalam bahasa Arab dan Inggris setiap hari melalui pemberian mufrodat, pidato 3 bahasa, dan muhadatsah rutin.</p>"
    }
  ];
}
async function getTestimonials() {
  try {
    const records = await pb.collection("testimonials").getFullList({
      sort: "created"
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn("PocketBase fetch testimonials failed:", e);
  }
  return [
    {
      id: "1",
      name: "H. Bambang Sugianto",
      role: "Wali Santri Kelas 5 TMI (Depok)",
      quote: "Alhamdulillah putra kami tidak hanya hafal Al-Qur'an 15 juz, tapi juga mandiri dan mahir berpidato bahasa Arab. Disiplin Daar El-Manshur sangat terasa perkembangannya."
    },
    {
      id: "2",
      name: "Muhammad Farhan, S.Ked",
      role: "Alumni Angkatan 2018 (Mahasiswa Kedokteran)",
      quote: "Pendidikan adab, kemandirian, dan bahasa di Daar El-Manshur menjadi modal utama saya menembus PTN dan beradaptasi di dunia kedokteran."
    }
  ];
}
async function getGallery() {
  try {
    const records = await pb.collection("gallery").getFullList({
      sort: "-event_date"
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn("PocketBase fetch gallery failed:", e);
  }
  return [
    { id: "1", title: "Wisuda Khotmil Qur'an 30 Juz", caption: "Penyerahan sanad hafalan Al-Qur'an santri akhir.", photos: [], event_date: "2026-05-15" },
    { id: "2", title: "Pramuka & Camping Santri", caption: "Latihan kepemimpinan dan ketangkasan di alam terbuka.", photos: [], event_date: "2026-03-10" },
    { id: "3", title: "Language Contest 3 Bahasa", caption: "Panggung gembira & kompetisi pidato Arab-Inggris.", photos: [], event_date: "2026-02-20" }
  ];
}
async function getManagement() {
  try {
    const records = await pb.collection("management").getFullList({
      sort: "created"
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn("PocketBase fetch management failed:", e);
  }
  return [
    { id: "1", name: "KH. Ahmad Manshur, Lc., M.A.", position: "Pimpinan Pondok Pesantren", photo: "" },
    { id: "2", name: "Ustadz H. Syahrul Ramadhan, S.Pd.I", position: "Direktur KMI / TMI", photo: "" },
    { id: "3", name: "Ustadzah Hj. Fatimah Azzahra, M.Ag", position: "Pengasuh Santri Putri & Tahfidz", photo: "" },
    { id: "4", name: "Ustadz Muhammad Rizky, M.Pd", position: "Ketua Panitia PSB", photo: "" }
  ];
}
async function getDownloads() {
  try {
    const records = await pb.collection("downloads").getFullList({
      sort: "created"
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn("PocketBase fetch downloads failed:", e);
  }
  return [
    { id: "1", title: "Brosur Informasi PSB 2026/2027 (PDF)", category: "Brosur PSB", description: "Panduan lengkap alur pendaftaran, rincian biaya, & jadwal seleksi.", file: "#" },
    { id: "2", title: "Formulir Pendaftaran Santri Baru PDF", category: "Formulir", description: "Formulir cetak isian calon santri & wali santri.", file: "#" }
  ];
}

export { getFileUrl as a, getGallery as b, getSiteSettings as c, getDownloads as d, getManagement as e, getPrograms as f, getAllPosts as g, getTestimonials as h, getPostBySlug as i, getLatestPosts as j };
