<?php
header('Content-Type: application/json; charset=utf-8');
require 'config.php';  // di sini harus sudah connect ke petpaw_db

$sql = "SELECT * FROM `orders` ORDER BY `created_at` DESC";
$result = mysqli_query($conn, $sql);

if (!$result) {
    http_response_code(500);
    echo json_encode([
        'error'   => true,
        'message' => 'Query failed: ' . mysqli_error($conn)
    ]);
    exit;
}

$rows = [];
while ($row = mysqli_fetch_assoc($result)) {
    $rows[] = $row;
}

echo json_encode($rows);

