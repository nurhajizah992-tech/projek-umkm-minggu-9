// produk.js - data produk dan fungsi untuk menampilkan produk (NOMOR_WA ada di main.js)

// Daftar produk (satu sumber data untuk Beranda, Katalog, dan Detail Produk)
const PRODUK = [
  {
    "id": 0,
    "nama": "Brownies Cokelat",
    "harga": "Rp25.000",
    "desc": "Brownies cokelat lembut dan nikmat.",
    "img": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    "badge": "Best Seller"
  },
  {
    "id": 1,
    "nama": "Dessert Stroberi",
    "harga": "Rp20.000",
    "desc": "Dessert creamy dengan rasa manis dan segar.",
    "img": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
    "badge": ""
  },
  {
    "id": 2,
    "nama": "Tiramisu Cup",
    "harga": "Rp18.000",
    "desc": "Dessert lembut dengan krim dan cokelat.",
    "img": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
    "badge": ""
  },
  {
    "id": 3,
    "nama": "Donat Mini",
    "harga": "Rp15.000",
    "desc": "Donat empuk dengan topping manis.",
    "img": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80",
    "badge": "Baru"
  }
];

// Membuat HTML satu kartu produk
function kartuProduk(p) {
  const badge = p.badge
    ? `<span class="absolute top-2 left-2 bg-[#a6536a] text-white text-xs font-bold px-3 py-1 rounded-full shadow">${p.badge}</span>`
    : "";
  return `<article class="bg-white dark:bg-gray-800 rounded-[14px] overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition">
    <div class="relative">
      <img src="${p.img}" alt="${p.nama}" class="block w-full h-[190px] object-contain">
      ${badge}
    </div>
    <div class="p-4">
      <h3 class="text-lg font-bold text-[#843f55] dark:text-pink-300 mb-2">${p.nama}</h3>
      <p class="text-sm leading-normal min-h-[42px] mb-2">${p.desc}</p>
      <p class="text-[19px] font-bold text-[#a6536a] dark:text-pink-300 mb-3">${p.harga}</p>
      <a href="detail-produk.html?id=${p.id}" class="block text-center bg-[#a6536a] text-white px-5 py-3 rounded-lg hover:bg-[#843f55] transition">Lihat Detail</a>
    </div>
  </article>`;
}

// Menampilkan daftar produk ke elemen tertentu (daftarId = produk tertentu saja, boleh dikosongkan)
function tampilkanProduk(idElemen, daftarId) {
  const el = document.getElementById(idElemen);
  if (!el) return;
  const daftar = daftarId ? PRODUK.filter(p => daftarId.includes(p.id)) : PRODUK;
  el.innerHTML = daftar.map(kartuProduk).join("");
}

// Halaman detail: membaca ?id= dari alamat, kalau kosong tampilkan produk pertama.
// Isi halaman diisi lewat textContent ke elemen yang sudah ada di HTML.
function tampilkanDetail() {
  const id = new URLSearchParams(location.search).get("id") ?? 0;
  const p = PRODUK[id];
  const namaProduk = ambil("#detail-nama");

  if (!p) {
    namaProduk.textContent = "Produk tidak ditemukan";
    ambil("#detail-singkat").textContent = "Silakan kembali ke Katalog untuk memilih produk.";
    ubahTampil(ambil("#tombol-pesan"), false);
    return;
  }

  document.title = p.nama + " | Zijah Sweet Treats";
  ambil("#crumb").textContent = p.nama;
  ambil("#detail-gambar").src = p.img;
  ambil("#detail-gambar").alt = p.nama;
  namaProduk.textContent = p.nama;
  ambil("#detail-singkat").textContent = p.desc;
  ambil("#detail-harga").textContent = p.harga;
  ambil("#detail-deskripsi").textContent = p.desc + " Dibuat segar setiap hari dengan bahan pilihan.";

  const badge = ambil("#detail-badge");
  if (p.badge) {
    badge.textContent = p.badge;
    ubahTampil(badge, true);
  }

  // data untuk modal konfirmasi pesanan
  ambil("#modal-pesan-nama").textContent = p.nama;
  ambil("#modal-pesan-harga").textContent = p.harga;
  const pesanWA = encodeURIComponent("Halo Zijah Sweet Treats, saya ingin memesan " + p.nama);
  ambil("#lanjut-wa").href = "https://wa.me/" + NOMOR_WA + "?text=" + pesanWA;
}

