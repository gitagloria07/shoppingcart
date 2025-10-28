📘Deskripsi Singkat
Gitea Shop adalah aplikasi toko online sederhana berbasis React + Tailwind CSS yang menampilkan daftar produk dan fitur keranjang belanja dinamis.
Pengguna dapat menambahkan produk ke keranjang, dan data keranjang akan berubah secara otomatis (real-time update) menggunakan state di React.

⚙ Komponen Utama
Aplikasi ini terdiri dari tiga komponen utama yang saling berhubungan:
1. App.jsx
Komponen utama yang mengatur alur aplikasi.
Menyimpan state keranjang (cart) dan meneruskan data serta fungsi ke komponen lain melalui props.
2. ProductList.jsx
Menampilkan daftar produk.
Menggunakan props (onAddToCart) dari App.jsx untuk menambahkan produk ke keranjang saat tombol ditekan.
3. Cart.jsx
Menampilkan isi keranjang secara dinamis.
Menerima data produk dari App.jsx melalui props (cartItems) dan langsung memperbarui tampilan saat ada perubahan state.

Penggunaan Props dan State

State	App.jsx	Menyimpan data keranjang menggunakan useState([])
Props (ke ProductList)	onAddToCart	Dikirim dari App.jsx ke ProductList.jsx agar tombol "Tambah ke Keranjang" bisa berfungsi
Props (ke Cart)	cartItems	Dikirim dari App.jsx ke Cart.jsx untuk menampilkan isi keranjang
Perubahan Dinamis	Tombol Tambah	Setiap klik tombol produk → data keranjang bertambah otomatis
