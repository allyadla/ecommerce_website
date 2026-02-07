<?php
header("Content-Type: application/json; charset=UTF-8");
require "config.php"; // gunakan koneksi di atas

$owner_name   = trim($_POST['owner_name']   ?? '');
$phone        = trim($_POST['phone']        ?? '');
$pet_name     = trim($_POST['pet_name']     ?? '');
$service_id   = trim($_POST['service_id']   ?? '');
$service_type = trim($_POST['service_type'] ?? '');
$booking_date = trim($_POST['booking_date'] ?? '');  // format YYYY-MM-DD dari <input type="date">

if ($owner_name === '' || $phone === '' || $pet_name === '' ||
    $service_id === '' || $service_type === '' || $booking_date === '') {

    echo json_encode([
        "status"  => "error",
        "message" => "Data booking belum lengkap"
    ]);
    exit;
}

$sql = "INSERT INTO bookings
        (owner_name, phone, pet_name, service_id, service_type, booking_date)
        VALUES (?, ?, ?, ?, ?, ?)";

$stmt = mysqli_prepare($conn, $sql);

if (!$stmt) {
    echo json_encode([
        "status"  => "error",
        "message" => "Prepare failed: " . mysqli_error($conn)
    ]);
    exit;
}

mysqli_stmt_bind_param(
    $stmt,
    "ssssss",
    $owner_name,
    $phone,
    $pet_name,
    $service_id,
    $service_type,
    $booking_date
);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "status"     => "success",
        "booking_id" => mysqli_insert_id($conn)
    ]);
} else {
    echo json_encode([
        "status"  => "error",
        "message" => "Execute failed: " . mysqli_stmt_error($stmt)
    ]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
