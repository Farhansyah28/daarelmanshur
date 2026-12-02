# Website Resmi Pondok Pesantren Modern Daar El-Manshur Depok

Repository ini berisi konfigurasi produksi (*production build*) dan deployment Docker untuk website resmi **Pondok Pesantren Modern Daar El-Manshur Depok** yang dijalankan di lingkungan homelab.

---

## Arsitektur & Teknologi

Website ini dibangun menggunakan arsitektur modern yang ringan, cepat, dan terpisah antara tampilan (*frontend*) dan pengelolaan data (*backend/CMS*):

| Komponen | Teknologi | Fungsi | Port Internal / Host |
| :--- | :--- | :--- | :--- |
| **Frontend (Web & Panel Admin)** | Astro v4 (SSR Node.js 20) | Menampilkan halaman publik & panel pengelola web | `4321` $\rightarrow$ `3055` |
| **Backend & Database (CMS)** | PocketBase v0.22.21 (Go + SQLite) | REST API, autentikasi admin, database, & penyimpanan media | `8090` $\rightarrow$ `8095` |
| **Akses Publik** | Cloudflare Tunnel (`cloudflared`) | Reverse proxy aman ke domain publik tanpa membuka port router | HTTPS |

---

## Fitur Utama

* **Halaman Publik**:
  * Beranda, Profil Pesantren (Sejarah, Visi & Misi), Program Pendidikan, Berita & Kegiatan, Galeri Foto, Unduhan Brosur/PDF, Informasi PSB/PPDB, Kontak & Peta Lokasi, serta integrasi tombol WhatsApp PSB.
* **Panel Pengelola (`/admin`)**:
  * Manajemen Berita & Kegiatan, Program Pendidikan, Galeri Foto, Dokumen Unduhan, Struktur Pengurus, Testimoni Wali & Alumni, Pengaturan Web, dan Ganti Password.

---

## Struktur Direktori

```text
daarelmanshur/
├── docker-compose.yml              # Orkestrasi container PocketBase & Astro SSR
├── README.md                       # Dokumentasi proyek
├── frontend/
│   ├── Dockerfile                  # Image runner Node.js 20 Alpine untuk Astro SSR
│   ├── package.json                # Daftar dependensi runtime produksi
│   ├── package-lock.json
│   └── dist/                       # Production build Astro (client & server)
└── sql/
    └── daarelmanshur_clean_mysql.sql  # Dump referensi skema & data awal konten
```

> [!NOTE]
> Binary `pocketbase` dan folder data persisten (`pb_data/`) tidak disimpan di Git demi menjaga ukuran repository dan keamanan data. Data persisten PocketBase dimapping langsung ke direktori `~/homelab/docker/appdata/daarelmanshur/pb_data`.

---

## Cara Menjalankan di Server (Docker)

### 1. Persiapan Direktori & Binary PocketBase
Pastikan jaringan Docker `homelab` sudah dibuat dan binary `pocketbase` (`v0.22.21` Linux amd64) tersedia di root folder proyek:

```bash
# Buat network external (jika belum ada)
docker network create homelab

# Siapkan folder data persisten
mkdir -p ~/homelab/docker/appdata/daarelmanshur/pb_data
```

### 2. Jalankan Container
```bash
docker compose up -d --build
```

Perintah di atas akan menjalankan dua container:
* `daarelmanshur-pb` (PocketBase backend pada port `8095`)
* `daarelmanshur-web` (Astro SSR frontend pada port `3055`)

### 3. Cek Status & Kesehatan Layanan
```bash
# Cek status container
docker ps --filter "name=daarelmanshur"

# Cek health endpoint PocketBase
curl -s http://localhost:8095/api/health
```

---

## Konfigurasi Akses & Domain

* **Akses Lokal (LAN)**:
  * Website Publik: `http://<IP-SERVER>:3055`
  * Panel Admin Web: `http://<IP-SERVER>:3055/admin/login`
  * PocketBase Admin UI: `http://<IP-SERVER>:8095/_/`
* **Akses Publik (Cloudflare Tunnel)**:
  * Domain utama (`daarelmanshur.ponpes.id`) diarahkan ke `http://localhost:3055`
  * Endpoint API/Media (`pb.boang.my.id`) diarahkan ke `http://localhost:8095`

> [!TIP]
> Frontend sudah dikonfigurasi agar otomatis mendeteksi lingkungan akses: apabila dibuka melalui `localhost`, IP LAN (`192.168.*`), atau Tailscale (`100.*`), request API otomatis mengarah ke port `8095`; sedangkan jika dibuka melalui domain publik, request mengarah ke `https://pb.boang.my.id`.

---

## Backup & Pemeliharaan

Seluruh data website (artikel, pengaturan, akun pengelola, dan file gambar/PDF yang diunggah) tersimpan dalam satu folder:

```text
~/homelab/docker/appdata/daarelmanshur/pb_data/
```

Untuk melakukan backup berkala, cukup arsipkan folder `pb_data/` tersebut atau salin file `data.db` dan folder `storage/`.

### Perintah Bermanfaat
```bash
# Melihat log frontend atau backend
docker logs -f daarelmanshur-web
docker logs -f daarelmanshur-pb

# Restart layanan
docker compose restart

# Membuat akun Super Admin PocketBase baru (jika diperlukan)
./pocketbase admin create <email> <password> --dir ~/homelab/docker/appdata/daarelmanshur/pb_data
```
