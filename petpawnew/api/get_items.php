<?php
header('Content-Type: application/json; charset=utf-8');
require 'config.php';

$type = $_GET['type'] ?? 'product';

// Mapping tipe ke nama tabel
$map = [
  'product'  => 'products',
  'grooming' => 'grooming',
  'boarding' => 'boarding'
];

if (!isset($map[$type])) {
  echo json_encode([]);
  exit;
}

$table = $map[$type];

// Ambil semua data dari tabel terkait
$sql = "SELECT * FROM `$table` ORDER BY id DESC";
$result = mysqli_query($conn, $sql);

if (!$result) {
  http_response_code(500);
  echo json_encode([
    "status"  => "error",
    "message" => "Query failed: " . mysqli_error($conn)
  ]);
  exit;
}

$data = [];
while ($row = mysqli_fetch_assoc($result)) {
  $data[] = $row;
}

echo json_encode($data);
