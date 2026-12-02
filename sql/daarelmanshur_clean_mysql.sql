SET FOREIGN_KEY_CHECKS = 0;
SET NAMES utf8mb4;
DROP TABLE IF EXISTS `posts`;
CREATE TABLE IF NOT EXISTS `posts` (
  `category` VARCHAR(255),
  `content` LONGTEXT,
  `cover` VARCHAR(255),
  `created` VARCHAR(255),
  `id` VARCHAR(255),
  `publish_date` VARCHAR(255),
  `slug` VARCHAR(255),
  `status` VARCHAR(255),
  `title` VARCHAR(255),
  `updated` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `posts` (`category`, `content`, `cover`, `created`, `id`, `publish_date`, `slug`, `status`, `title`, `updated`) VALUES ('Kegiatan Santri', 'asdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdasasdasdasdasdadasdas', 'screenshot_2026_01_26_152058_rgmq7msde7.png', '2026-07-31 06:10:59.223Z', '8zbmpzzejndiv9c', '2026-07-31 06:11:00.106Z', 'test', 'published', 'test', '2026-07-31 06:10:59.223Z');
INSERT INTO `posts` (`category`, `content`, `cover`, `created`, `id`, `publish_date`, `slug`, `status`, `title`, `updated`) VALUES ('Prestasi', 'ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ijdsfjisdjifijdsfjidsidj ', 'screenshot_2026_01_29_163716_yty7hj5n0m.webp', '2026-07-31 21:28:42.253Z', 'j6r98n6vushbm2s', '2026-07-31 21:28:41.985Z', 'testing123', 'published', 'testing123', '2026-07-31 21:28:42.253Z');
DROP TABLE IF EXISTS `programs`;
CREATE TABLE IF NOT EXISTS `programs` (
  `badge` VARCHAR(255),
  `created` VARCHAR(255),
  `full_description` LONGTEXT,
  `icon` VARCHAR(255),
  `id` VARCHAR(255),
  `order` VARCHAR(255),
  `short_description` LONGTEXT,
  `slug` VARCHAR(255),
  `title` VARCHAR(255),
  `updated` VARCHAR(255),
  `rincian` VARCHAR(255),
  `targets` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `programs` (`badge`, `created`, `full_description`, `icon`, `id`, `order`, `short_description`, `slug`, `title`, `updated`, `rincian`, `targets`) VALUES ('تخصص', '2026-07-31 22:24:33.142Z', '', '', 'z5b3vol5dkstqtq', 0, 'Sistem kurikulum pengajaran Islam terpadu', 'tmi', 'TMI', '2026-07-31 23:05:38.561Z', '', 'asasa\nasasas\nasasa');
DROP TABLE IF EXISTS `pages`;
CREATE TABLE IF NOT EXISTS `pages` (
  `content` LONGTEXT,
  `created` VARCHAR(255),
  `id` VARCHAR(255),
  `slug` VARCHAR(255),
  `title` VARCHAR(255),
  `updated` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
DROP TABLE IF EXISTS `management`;
CREATE TABLE IF NOT EXISTS `management` (
  `created` VARCHAR(255),
  `id` VARCHAR(255),
  `name` VARCHAR(255),
  `order` VARCHAR(255),
  `photo` VARCHAR(255),
  `position` VARCHAR(255),
  `updated` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `management` (`created`, `id`, `name`, `order`, `photo`, `position`, `updated`) VALUES ('2026-07-31 21:36:44.302Z', '0nd6vgp44mq5wi5', 'Lutfi Zulkarnain, S Ag, M E Sy', 0, '', 'Pimpinan Pondok Pesantren', '2026-07-31 21:39:01.936Z');
DROP TABLE IF EXISTS `gallery`;
CREATE TABLE IF NOT EXISTS `gallery` (
  `caption` LONGTEXT,
  `created` VARCHAR(255),
  `event_date` VARCHAR(255),
  `id` VARCHAR(255),
  `photos` VARCHAR(255),
  `title` VARCHAR(255),
  `updated` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `gallery` (`caption`, `created`, `event_date`, `id`, `photos`, `title`, `updated`) VALUES ('Penyerahan sanad hafalan Al-Qur\'an santri akhir.', '2026-07-31 21:36:44.333Z', '2026-05-15 00:00:00.000Z', 'l0dz98zic6txjy3', '[]', 'Wisuda Khotmil Qur\'an 30 Juz', '2026-07-31 21:36:44.333Z');
INSERT INTO `gallery` (`caption`, `created`, `event_date`, `id`, `photos`, `title`, `updated`) VALUES ('Latihan kepemimpinan dan ketangkasan di alam terbuka.', '2026-07-31 21:36:44.336Z', '2026-03-10 00:00:00.000Z', 'size8amyvb89t8d', '[]', 'Pramuka & Camping Santri', '2026-07-31 21:36:44.336Z');
INSERT INTO `gallery` (`caption`, `created`, `event_date`, `id`, `photos`, `title`, `updated`) VALUES ('Panggung gembira & kompetisi pidato Arab-Inggris.', '2026-07-31 21:36:44.339Z', '2026-02-20 00:00:00.000Z', '75y29ftb3dp6er7', '[]', 'Language Contest 3 Bahasa', '2026-07-31 21:36:44.339Z');
DROP TABLE IF EXISTS `downloads`;
CREATE TABLE IF NOT EXISTS `downloads` (
  `category` VARCHAR(255),
  `created` VARCHAR(255),
  `description` LONGTEXT,
  `file` VARCHAR(255),
  `id` VARCHAR(255),
  `title` VARCHAR(255),
  `updated` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE IF NOT EXISTS `testimonials` (
  `avatar` VARCHAR(255),
  `created` VARCHAR(255),
  `id` VARCHAR(255),
  `name` VARCHAR(255),
  `quote` LONGTEXT,
  `role` VARCHAR(255),
  `updated` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `testimonials` (`avatar`, `created`, `id`, `name`, `quote`, `role`, `updated`) VALUES ('', '2026-07-31 21:40:55.282Z', 'k4bfbxb0beqvvz1', 'H. Bambang Sugianto', 'Alhamdulillah putra kami tidak hanya hafal Al-Qur\'an 15 juz, tapi juga mandiri dan mahir berpidato bahasa Arab. Disiplin Daar El-Manshur sangat terasa perkembangannya.', 'Wali Santri Kelas 5 TMI (Depok)', '2026-07-31 21:40:55.282Z');
INSERT INTO `testimonials` (`avatar`, `created`, `id`, `name`, `quote`, `role`, `updated`) VALUES ('', '2026-07-31 21:40:55.284Z', 'akw2fy8b0ftk8sc', 'Muhammad Farhan, S.Ked', 'Pendidikan adab, kemandirian, dan bahasa di Daar El-Manshur menjadi modal utama saya menembus PTN dan beradaptasi di dunia kedokteran.', 'Alumni Angkatan 2018 (Mahasiswa Kedokteran)', '2026-07-31 21:40:55.284Z');
DROP TABLE IF EXISTS `site_settings`;
CREATE TABLE IF NOT EXISTS `site_settings` (
  `address` VARCHAR(255),
  `created` VARCHAR(255),
  `gmaps_embed_url` VARCHAR(255),
  `hero_headline` VARCHAR(255),
  `hero_subheadline` VARCHAR(255),
  `id` VARCHAR(255),
  `instagram_handle` VARCHAR(255),
  `phone_wa` VARCHAR(255),
  `site_name` VARCHAR(255),
  `stat_alumni` VARCHAR(255),
  `stat_pengajar` VARCHAR(255),
  `stat_santri` VARCHAR(255),
  `stat_tahun` VARCHAR(255),
  `updated` VARCHAR(255),
  `wa_template` VARCHAR(255),
  `hero_bg_image` VARCHAR(255),
  `hero_bg_opacity` VARCHAR(255),
  `psb_info` VARCHAR(255),
  `sejarah` VARCHAR(255),
  `visi` VARCHAR(255),
  `misi` VARCHAR(255),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO `site_settings` (`address`, `created`, `gmaps_embed_url`, `hero_headline`, `hero_subheadline`, `id`, `instagram_handle`, `phone_wa`, `site_name`, `stat_alumni`, `stat_pengajar`, `stat_santri`, `stat_tahun`, `updated`, `wa_template`, `hero_bg_image`, `hero_bg_opacity`, `psb_info`, `sejarah`, `visi`, `misi`) VALUES ('Jl. Mandor Tadjir No.45, Pd. Petir, Kec. Bojongsari, Kota Depok, Jawa Barat 16517', '2026-07-31 05:44:03.452Z', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.234!2d106.7337!3d-6.3738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69efd18721c563%3A0xb30cf406a72e8111!2sPondok%20Pesantren%20Modern%20Daar%20El-Manshur!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid', 'Mendidik Generasi Sholeh,Cerdas &Beradab', 'Pondok Pesantren Modern Daar El-Manshur Depok memadukan kurikulum TMI, Tahfidz Al-Qur\'an, dan penguasaan bahasa internasional.', '9jtjjs512tgu287', 'daarelmanshur', '6281234567890', 'Daar El Manshur Depok', '30+', '20', '200+', '2017', '2026-07-31 23:08:14.220Z', 'Assalamu%27alaikum%2C%20saya%20ingin%20bertanya%20mengenai%20pendaftaran%20santri%20baru%20Daar%20El-Manshur', '34vbg66lggkn_56xqolxyn2.webp', '80', 'Tahun Ajaran 2026/2027 · Kuota Terbatas untuk Jenjang TMI / SMP & SMA Terpadu.', 'Pondok Pesantren Modern Daar El-Manshur didirikan di Depok dengan niat suci mencetak generasi mukmin yang tangguh, berilmu luas, dan berakhlakul karimah.\n\nMengadopsi pola pendidikan TMI (Kulliyatul Mu\'allimin Al-Islamiyah) yang teruji, pesantren tumbuh menjadi lembaga pendidikan Islam yang dipercaya wali santri dari berbagai daerah.', 'Menjadi lembaga pendidikan Islam unggulan yang melahirkan insan kamil berjiwa santri, berwawasan global, serta bertafaqquh fiddin.', '- Menyelenggarakan sistem pendidikan TMI terpadu 24 jam dengan disiplin tinggi.\n- Membimbing santri dalam menghafal, memahami, dan mengamalkan Al-Qur\'an (Tahfidz).\n- Menciptakan lingkungan aktif berbahasa Arab dan Inggris secara mandiri.\n- Membentuk karakter kepemimpinan, kemandirian, dan etika keislaman (Adab).');
SET FOREIGN_KEY_CHECKS = 1;