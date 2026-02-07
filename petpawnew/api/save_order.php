<?php
header("Content-Type: application/json; charset=utf-8");
require "config.php"; // pastikan ini pakai DB 'petpaw'

$name    = $_POST["name"] ?? "";
$phone   = $_POST["phone"] ?? "";
$address = $_POST["address"] ?? "";
$items   = $_POST["items"] ?? "[]";
$total   = (int) ($_POST["total"] ?? 0);

$name    = trim($name);
$phone   = trim($phone);
$address = trim($address);

if ($name === "" || $phone === "" || $address === "") {
    echo json_encode([
        "status"  => "error",
        "message" => "Data tidak lengkap"
    ]);
    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "INSERT INTO orders (name, phone, address, items, total)
     VALUES (?, ?, ?, ?, ?)"
);

if (!$stmt) {
    echo json_encode([
        "status"  => "error",
        "message" => "Prepare failed: " . mysqli_error($conn)
    ]);
    exit;
}

mysqli_stmt_bind_param($stmt, "ssssi", $name, $phone, $address, $items, $total);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "status"   => "success",
        "order_id" => mysqli_insert_id($conn)
    ]);
} else {
    echo json_encode([
        "status"  => "error",
        "message" => "Gagal menyimpan pesanan: " . mysqli_stmt_error($stmt)
    ]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
