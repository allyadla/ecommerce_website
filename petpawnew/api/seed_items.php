<?php
// api/seed_items.php
// Jalankan sekali saja untuk mengisi tabel products, grooming, boarding

require 'config.php'; // pastikan ini sama seperti file API lain (save_order, get_items, dll)

// ====== DATA PRODUCT (dari DEFAULT_PRODUCTS) ======
$products = [
  ['title' => 'Makanan Kucing Royal Soft 2kg',  'price' => 85000,  'img' => 'images/makanan_kucing_2kg.png',          'desc' => 'Rendah lemak, cocok untuk kucing indoor.'],
  ['title' => 'Makanan Kucing Tuna Crunch 1kg', 'price' => 52000,  'img' => 'images/makanan_kucing.png',            'desc' => 'Crunchy tuna premium penuh nutrisi.'],
  ['title' => 'Makanan Anjing Adult Salmon 5kg','price' => 240000, 'img' => 'images/makanan_anjing_adult_salmon.png','desc' => 'Protein salmon tinggi untuk bulu & kulit.'],
  ['title' => 'Dog Treats Beef Stick 500gr',    'price' => 35000,  'img' => 'images/DogTreats.png',                  'desc' => 'Cemilan sehat untuk anjing dewasa & puppy.'],
  ['title' => 'Pasir Kucing Premium 10L',       'price' => 77000,  'img' => 'images/Pasirkucing10L.png',             'desc' => 'Pasir wangi gumpal, anti bau & hemat.'],
  ['title' => 'Shampoo Kucing Chamomile 250ml', 'price' => 30000,  'img' => 'images/shampo_kucing.png',              'desc' => 'Formula lembut, mengurangi rontok.'],
  ['title' => 'Kalung Anjing Anti Kutu',        'price' => 55000,  'img' => 'images/KalungAntiKutu.png',             'desc' => 'Perlindungan anjing dari kutu hingga 3 bulan.'],
  ['title' => 'Kalung Kucing Anti Kutu',        'price' => 45000,  'img' => 'images/KalungKucingAntiKutu.png',       'desc' => 'Melindungi kucing dari kutu hingga 3 bulan.'],
  ['title' => 'Vitamin Multivit Kucing & Anjing','price' => 45000, 'img' => 'images/vitaminkucing.png',              'desc' => 'Meningkatkan nafsu makan & imunitas.'],
  ['title' => 'Vitamin Multivit Anjing',        'price' => 55000,  'img' => 'images/vitaminanjing.png',              'desc' => 'Meningkatkan nafsu makan & imunitas anabul.'],
  ['title' => 'Drontal Dog 1 Tablet',           'price' => 13000,  'img' => 'images/Obatcacinganjing.png',           'desc' => 'Obat cacing untuk anjing.'],
  ['title' => 'O-Cing Cat 1 Tablet',            'price' => 12000,  'img' => 'images/Obatcacingkucing.png',           'desc' => 'Obat cacing untuk kucing.'],
  ['title' => 'Baju Jas Kucing / Anjing',       'price' => 73402,  'img' => 'images/JasHewan.png',                   'desc' => 'Baju jas ukuran M–XL.'],
  ['title' => 'Mangkuk Makan Bulat',            'price' => 10000,  'img' => 'images/Mangkuk.png',                    'desc' => 'Mangkuk anti licin & anti semut.'],
  ['title' => 'Mainan Bola Kucing',             'price' => 20000,  'img' => 'images/mainan_bola.png',                'desc' => 'Mainan bola untuk anabul.'],
  ['title' => 'Kandang Lipat Portabel',         'price' => 30000,  'img' => 'images/kandang_lipat_portabel.png',    'desc' => 'Kandang portabel untuk anabul.'],
];

// ====== DATA GROOMING ======
$grooming = [
  ['title' => 'Grooming Basic',       'price' => 70000,  'img' => 'images/BasicGrooming.png',    'desc' => 'Mandi, blow, potong kuku, pembersihan telinga.'],
  ['title' => 'Grooming Premium',     'price' => 120000, 'img' => 'images/Premiumgrooming.png',  'desc' => 'Spa bulu + perawatan kulit + parfum premium.'],
  ['title' => 'Grooming Anti Kutu',   'price' => 150000, 'img' => 'images/Groomingkutu.png',     'desc' => 'Shampoo anti kutu + treatment anti parasit.'],
  ['title' => 'Grooming Fluffy Care', 'price' => 110000, 'img' => 'images/groomingfluf.png',     'desc' => 'Untuk bulu panjang, anti kusut + fluffy styling.'],
  ['title' => 'Paket Puppy/Kitten',   'price' => 60000,  'img' => 'images/puppykitten.png',      'desc' => 'Perawatan khusus bayi hewan, ekstra lembut.'],
];

// ====== DATA BOARDING ======
$boarding = [
  ['title' => 'Penitipan Harian',   'price' => 120000, 'img' => 'images/Penitipanharian.png',   'desc' => 'Area bermain, update foto harian.'],
  ['title' => 'Penitipan Mingguan', 'price' => 700000, 'img' => 'images/PenitipanMingguan.png', 'desc' => 'Termasuk makanan & perawatan ringan.'],
];

// --- helper insert ---
function insertItems($conn, $table, $items) {
  foreach ($items as $p) {
    $title = mysqli_real_escape_string($conn, $p['title']);

    // cegah data dobel kalau script dijalankan lagi
    $check = mysqli_query($conn, "SELECT id FROM `$table` WHERE title='$title' LIMIT 1");
    if ($check && mysqli_num_rows($check) > 0) {
      continue;
    }

    $stmt = mysqli_prepare(
      $conn,
      "INSERT INTO `$table` (title, price, description, image)
       VALUES (?, ?, ?, ?)"
    );
    mysqli_stmt_bind_param(
      $stmt,
      "siss",
      $p['title'],
      $p['price'],
      $p['desc'],
      $p['img']
    );
    mysqli_stmt_execute($stmt);
  }
}

// SESUAIKAN nama tabel dengan yang dipakai di get_items.php
insertItems($conn, 'products',  $products);
insertItems($conn, 'grooming',  $grooming);
insertItems($conn, 'boarding',  $boarding);

echo "Seed selesai";
