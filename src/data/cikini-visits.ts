type Text = [string, string];
type Visit = { manager: Text; source: string; history: Text; highlights: Text; tips: Text; photo: Text; steps: Text[]; faq: [Text, Text][] };

export const cikiniVisits: Partial<Record<string, Visit>> = {
  "museum-mh-thamrin": {
    manager: ["Museum M.H. Thamrin dikelola oleh Unit Pengelola Museum Kesejarahan Jakarta di bawah Dinas Kebudayaan DKI Jakarta. Unit ini merawat bangunan dan koleksi serta menyelenggarakan layanan museum untuk pengunjung.", "The Jakarta History Museums Management Unit, part of Jakarta’s Cultural Department, manages M.H. Thamrin Museum. It looks after the building and collection and provides visitor services."],
    source: "https://museum.kemenbud.go.id/museum/profile/museum%2Bmh.%2Bthamrin",
    history: ["Bangunan ini mula-mula dipakai sebagai gudang. Thamrin membelinya pada 1927 untuk tempat berkumpul organisasi. Saat menjadi museum pada 1986, ruang pertemuan lama memperoleh fungsi baru sebagai tempat mengenal sejarah politik Jakarta.", "The building originally served as a warehouse. Thamrin bought it in 1927 as a meeting place for civic organisations. When the building became a museum in 1986, the former meeting rooms took on a new role interpreting Jakarta’s political history."],
    highlights: ["Perhatikan sumbu dari patung di halaman ke serambi rendah dan atap genteng. Di dalam, pilih satu foto rapat dan satu diorama. Bandingkan cara keduanya memperlihatkan siapa yang terlibat dan bagaimana organisasi bekerja.", "Look along the axis from the courtyard statue to the low veranda and tiled roof. Inside, choose one meeting photograph and one diorama. Compare how each shows who took part and how civic organisations worked."],
    tips: ["Sisihkan 45–60 menit agar sempat melihat halaman dan membaca label koleksi. Dari halte Salemba UI, ikuti peta menuju Kenari II dan cari nomor 15 di dekat Pasar Kenari.", "Allow 45–60 minutes to see the courtyard and read the collection labels. From the Salemba UI stop, follow the map to Kenari II and look for number 15 near Pasar Kenari."],
    photo: ["Dari jalur masuk halaman, sejajarkan patung dengan bagian tengah serambi untuk foto tampak depan. Geser ke tepi jalur untuk memasukkan atap genteng dan pepohonan dari sudut miring.", "From the courtyard approach, align the statue with the middle of the veranda for a head-on photograph. Move to the side of the path to include the tiled roof and trees at an angle."],
    steps: [
      ["Masuk dari Kenari II No. 15 dan berhenti di halaman untuk melihat patung dan serambi.", "Enter from Kenari II No. 15 and stop in the courtyard to see the statue and veranda."],
      ["Masuk ke ruang koleksi dan ikuti kisah Thamrin melalui foto, diorama, dan benda kenangan.", "Enter the galleries and follow Thamrin’s story through photographs, dioramas and memorabilia."],
      ["Saat keluar, gunakan kembali gerbang Kenari II; lanjutkan menuju Kramat Raya untuk Museum Sumpah Pemuda.", "Leave through the Kenari II gate and continue to Kramat Raya for the Youth Pledge Museum."],
    ],
    faq: [
      [["Apakah museum berada di Jalan M.H. Thamrin?", "Is the museum on Jalan M.H. Thamrin?"], ["Museum berada di Jalan Kenari II No. 15, Senen. Gunakan nama museum dan alamat Kenari saat memesan kendaraan.", "The museum is at Jalan Kenari II No. 15 in Senen. Use the museum name and Kenari address when booking a ride."]],
      [["Apa yang sebaiknya dilihat jika hanya punya 30 menit?", "What should I see with only 30 minutes?"], ["Lihat patung dan serambi dari halaman, lalu pilih foto dan satu diorama tentang peran Thamrin dalam gerakan kebangsaan.", "See the statue and veranda from the courtyard, then choose photographs and one diorama about Thamrin’s role in the nationalist movement."]],
    ],
  },
  "planetarium-jakarta": {
    manager: ["Planetarium dan Observatorium Jakarta berada dalam lingkup pengelolaan Unit Pengelola Pusat Kesenian Jakarta Taman Ismail Marzuki di bawah Dinas Kebudayaan DKI Jakarta. Teater Bintang menjadi ruang pertunjukan astronomi bagi pengunjung.", "Jakarta Planetarium and Observatory falls within the remit of the Taman Ismail Marzuki Arts Centre Management Unit under Jakarta’s Cultural Department. Its Star Theatre presents astronomy shows for visitors."],
    source: "https://jdih.jakarta.go.id/dokumenPeraturanDirectory/0031/LampiranTambahan2022PERGUB0031057_22_Dinas%20Kebudayaan.pdf#page=34",
    history: ["Pembangunan planetarium dimulai pada 1964 sebagai bagian dari pengembangan pendidikan astronomi. Teater dibuka kembali pada Desember 2025 dengan visualisasi digital yang memenuhi permukaan kubah.", "Construction began in 1964 as part of an effort to develop astronomy education. The theatre reopened in December 2025 with digital visuals projected across the dome."],
    highlights: ["Dari plaza TIM, cari bentuk kubah di antara bangunan pusat seni. Di dalam Teater Bintang, amati bagaimana proyeksi melintasi lengkung langit-langit dan mengubah arah pandang penonton sepanjang pertunjukan.", "From the TIM plaza, look for the dome among the arts centre buildings. Inside the Star Theatre, watch how the projection follows the curve of the ceiling and draws your gaze across the room during the show."],
    tips: ["Jadikan sesi Teater Bintang sebagai patokan waktu. Dari Stasiun Cikini, masuk lewat Cikini Raya dan beri waktu untuk menemukan loket serta antre sebelum sesi dimulai.", "Build the outing around your Star Theatre session. From Cikini Station, enter from Cikini Raya and leave time to find the ticket desk and queue before the show."],
    photo: ["Dari plaza, mundur secukupnya agar kubah masuk utuh dalam bingkai, dengan garis bangunan TIM sebagai pembanding. Di teater, ikuti petunjuk petugas tentang foto, lampu kilat, dan penggunaan layar.", "From the plaza, step back far enough to frame the whole dome with neighbouring TIM buildings for scale. In the theatre, follow staff instructions on photography, flash and screen use."],
    steps: [
      ["Dari gerbang Cikini Raya, seberangi plaza TIM sambil mencari kubah planetarium.", "From the Cikini Raya entrance, cross the TIM plaza and look for the planetarium dome."],
      ["Ikuti petunjuk ke Teater Bintang dan siapkan tiket sesi sebelum masuk antrean.", "Follow the signs to the Star Theatre and have your session ticket ready for the queue."],
      ["Setelah pertunjukan, kembali ke plaza untuk melihat kubah dari luar atau lanjut ke ruang pamer TIM.", "After the show, return to the plaza to view the dome from outside or continue to a TIM exhibition."],
    ],
    faq: [
      [["Apakah tiket planetarium sama dengan kunjungan ke plaza TIM?", "Does a TIM plaza visit include the planetarium show?"], ["Pilih tiket sesi Teater Bintang secara terpisah melalui kanal yang dicantumkan pada panduan kunjungan.", "Choose a separate Star Theatre session ticket through the channels listed in the visitor guide."]],
      [["Bagaimana jika sesi yang saya inginkan sudah penuh?", "What if my preferred session is full?"], ["Pilih sesi lain atau gunakan waktu untuk melihat plaza dan pameran TIM. Jadwalkan kunjungan museum di Kramat setelah sesi yang Anda pesan.", "Choose another session or use the time for the TIM plaza and exhibitions. Plan the Kramat museum visit after your booked show."]],
    ],
  },
};
