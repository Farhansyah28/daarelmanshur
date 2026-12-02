import PocketBase from 'pocketbase';

export const POCKETBASE_URL = 'https://pb.boang.my.id';
export const pb = new PocketBase(POCKETBASE_URL);

export interface SiteSettings {
  id: string;
  site_name: string;
  hero_headline: string;
  hero_subheadline: string;
  stat_santri: string;
  stat_tahun: string;
  stat_alumni: string;
  stat_pengajar: string;
  phone_wa: string;
  wa_template: string;
  address: string;
  instagram_handle: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  cover: string;
  category: string;
  publish_date: string;
  status: string;
}

export interface Program {
  id: string;
  title: string;
  badge: string;
  short_description: string;
  full_description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  photos: string[];
  event_date: string;
}

export interface ManagementPerson {
  id: string;
  name: string;
  position: string;
  photo: string;
}

export interface DownloadDoc {
  id: string;
  title: string;
  category: string;
  description: string;
  file: string;
}

// Helper to construct PocketBase file URL
export function getFileUrl(collectionName: string, recordId: string, fileName: string): string {
  if (!fileName) return '';
  return `${POCKETBASE_URL}/api/files/${collectionName}/${recordId}/${fileName}`;
}

// Fetchers with robust fallback data if PocketBase is unreachable or empty
export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const records = await pb.collection('site_settings').getFullList<SiteSettings>();
    if (records && records.length > 0) {
      return records[0];
    }
  } catch (e) {
    console.warn('PocketBase fetch site_settings failed, using fallback:', e);
  }

  return {
    id: 'default',
    site_name: 'Pondok Pesantren Modern Daar El-Manshur',
    hero_headline: 'Mendidik Generasi Rabbani, Berakhlaq Mulia & Berwawasan Global',
    hero_subheadline: 'Pondok Pesantren Modern Daar El-Manshur Depok menyelenggarakan sistem pendidikan TMI terpadu 24 jam dengan penekanan pada Al-Qur\'an, Bahasa Arab & Inggris.',
    stat_santri: '500+',
    stat_tahun: '15+',
    stat_alumni: '1,200+',
    stat_pengajar: '45+',
    phone_wa: '6281234567890',
    wa_template: 'Assalamu\'alaikum, saya ingin bertanya informasi pendaftaran santri baru (PSB).',
    address: 'Jl. Raya Sawangan No. 45, Depok, Jawa Barat',
    instagram_handle: 'daarelmanshur'
  };
}

export async function getLatestPosts(limit = 3): Promise<Post[]> {
  try {
    const records = await pb.collection('posts').getList<Post>(1, limit, {
      filter: 'status = "published"',
      sort: '-publish_date'
    });
    if (records.items && records.items.length > 0) {
      return records.items;
    }
  } catch (e) {
    console.warn('PocketBase fetch posts failed, using fallback:', e);
  }

  return [
    {
      id: '1',
      title: 'Pendaftaran Santri Baru (PSB) Tahun Ajaran 2026/2027 Resmi Dibuka',
      slug: 'pendaftaran-santri-baru-2026-2027',
      content: '<p>Pondok Pesantren Modern Daar El-Manshur Depok secara resmi membuka Penerimaan Santri Baru (PSB) untuk jenjang TMI/SMP dan SMA Terpadu. Kuota penerimaan dibatasi demi menjaga rasio pembinaan santri secara maksimal.</p><p>Pendaftaran dibuka melalui dua jalur: Jalur Prestasi Tahfidz & Jalur Tes Reguler. Calon santri dan wali santri dapat mengunduh brosur serta berkonsultasi langsung melalui panitia PSB WhatsApp.</p>',
      cover: '',
      category: 'Pengumuman',
      publish_date: new Date().toISOString(),
      status: 'published'
    },
    {
      id: '2',
      title: 'Wisuda Khotmil Qur\'an 30 Juz Santri Akhir TMI Daar El-Manshur',
      slug: 'wisuda-khotmil-quran-santri-akhir-tmi',
      content: '<p>Sebanyak 25 santri akhir TMI sukses menyelesaikan setoran hafalan Al-Qur\'an 30 juz mutqin dan menerima sanad keilmuan. Acara wisuda dihadiri oleh jajaran pimpinan pondok dan wali santri penuh khidmat.</p>',
      cover: '',
      category: 'Prestasi',
      publish_date: new Date(Date.now() - 86400000 * 3).toISOString(),
      status: 'published'
    },
    {
      id: '3',
      title: 'Kegiatan Lomba Bahasa (Language Contest) Arab & Inggris Santri Mukim',
      slug: 'kegiatan-lomba-bahasa-arab-inggris-santri',
      content: '<p>Untuk meningkatkan kemampuan pidato, debat, dan drama dalam 2 bahasa internasional, Organisasi Santri Daar El-Manshur menggelar Language Contest antar asrama selama 3 hari berturut-turut.</p>',
      cover: '',
      category: 'Kegiatan Santri',
      publish_date: new Date(Date.now() - 86400000 * 7).toISOString(),
      status: 'published'
    }
  ];
}

export async function getAllPosts(): Promise<Post[]> {
  try {
    const records = await pb.collection('posts').getFullList<Post>({
      sort: '-publish_date'
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn('PocketBase fetch all posts failed:', e);
  }

  return getLatestPosts(10);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const record = await pb.collection('posts').getFirstListItem<Post>(`slug = "${slug}"`);
    if (record) return record;
  } catch (e) {
    console.warn(`PocketBase fetch post slug "${slug}" failed:`, e);
  }

  const posts = await getAllPosts();
  return posts.find(p => p.slug === slug) || null;
}

export async function getPrograms(): Promise<Program[]> {
  try {
    const records = await pb.collection('programs').getFullList<Program>({
      sort: 'created'
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn('PocketBase fetch programs failed:', e);
  }

  return [
    {
      id: '1',
      title: 'TMI / KMI Terpadu (6 Tahun & 3 Tahun)',
      badge: 'تخصص',
      short_description: 'Sistem kurikulum pengajaran Islam terpadu 24 jam mengadopsi pola TMI Gontor.',
      full_description: '<p>Kurikulum Tarbiyatul Mu\'allimin/Mu\'allimat Al-Islamiyah (TMI) mengintegrasikan ilmu Syari\'ah, Bahasa Arab, Bahasa Inggris, dan Pendidikan Nasional secara seimbang dalam pengasuhan 24 jam.</p>'
    },
    {
      id: '2',
      title: 'Program Tahfidzul Qur\'an Mutqin',
      badge: 'تحفيظ',
      short_description: 'Bimbingan hafalan Al-Qur\'an dengan target 30 juz berstandar sanad.',
      full_description: '<p>Program pembinaan tahfidz dengan metode talaqqi dan muroja\'ah ketat bersama Huffazh berpengalaman untuk mencetak hafidz/hafidzah 30 juz mutqin.</p>'
    },
    {
      id: '3',
      title: 'Language Center (Bilingual Active Environment)',
      badge: 'لغة',
      short_description: 'Lingkungan wajib berbahasa Arab & Inggris aktif dalam kehidupan harian santri.',
      full_description: '<p>Santri dibiasakan berkomunikasi dalam bahasa Arab dan Inggris setiap hari melalui pemberian mufrodat, pidato 3 bahasa, dan muhadatsah rutin.</p>'
    }
  ];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const records = await pb.collection('testimonials').getFullList<Testimonial>({
      sort: 'created'
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn('PocketBase fetch testimonials failed:', e);
  }

  return [
    {
      id: '1',
      name: 'H. Bambang Sugianto',
      role: 'Wali Santri Kelas 5 TMI (Depok)',
      quote: 'Alhamdulillah putra kami tidak hanya hafal Al-Qur\'an 15 juz, tapi juga mandiri dan mahir berpidato bahasa Arab. Disiplin Daar El-Manshur sangat terasa perkembangannya.'
    },
    {
      id: '2',
      name: 'Muhammad Farhan, S.Ked',
      role: 'Alumni Angkatan 2018 (Mahasiswa Kedokteran)',
      quote: 'Pendidikan adab, kemandirian, dan bahasa di Daar El-Manshur menjadi modal utama saya menembus PTN dan beradaptasi di dunia kedokteran.'
    }
  ];
}

export async function getGallery(): Promise<GalleryItem[]> {
  try {
    const records = await pb.collection('gallery').getFullList<GalleryItem>({
      sort: '-event_date'
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn('PocketBase fetch gallery failed:', e);
  }

  return [
    { id: '1', title: 'Wisuda Khotmil Qur\'an 30 Juz', caption: 'Penyerahan sanad hafalan Al-Qur\'an santri akhir.', photos: [], event_date: '2026-05-15' },
    { id: '2', title: 'Pramuka & Camping Santri', caption: 'Latihan kepemimpinan dan ketangkasan di alam terbuka.', photos: [], event_date: '2026-03-10' },
    { id: '3', title: 'Language Contest 3 Bahasa', caption: 'Panggung gembira & kompetisi pidato Arab-Inggris.', photos: [], event_date: '2026-02-20' }
  ];
}

export async function getManagement(): Promise<ManagementPerson[]> {
  try {
    const records = await pb.collection('management').getFullList<ManagementPerson>({
      sort: 'created'
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn('PocketBase fetch management failed:', e);
  }

  return [
    { id: '1', name: 'KH. Ahmad Manshur, Lc., M.A.', position: 'Pimpinan Pondok Pesantren', photo: '' },
    { id: '2', name: 'Ustadz H. Syahrul Ramadhan, S.Pd.I', position: 'Direktur KMI / TMI', photo: '' },
    { id: '3', name: 'Ustadzah Hj. Fatimah Azzahra, M.Ag', position: 'Pengasuh Santri Putri & Tahfidz', photo: '' },
    { id: '4', name: 'Ustadz Muhammad Rizky, M.Pd', position: 'Ketua Panitia PSB', photo: '' }
  ];
}

export async function getDownloads(): Promise<DownloadDoc[]> {
  try {
    const records = await pb.collection('downloads').getFullList<DownloadDoc>({
      sort: 'created'
    });
    if (records && records.length > 0) {
      return records;
    }
  } catch (e) {
    console.warn('PocketBase fetch downloads failed:', e);
  }

  return [
    { id: '1', title: 'Brosur Informasi PSB 2026/2027 (PDF)', category: 'Brosur PSB', description: 'Panduan lengkap alur pendaftaran, rincian biaya, & jadwal seleksi.', file: '#' },
    { id: '2', title: 'Formulir Pendaftaran Santri Baru PDF', category: 'Formulir', description: 'Formulir cetak isian calon santri & wali santri.', file: '#' }
  ];
}
