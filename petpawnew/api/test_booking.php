<?php
header("Content-Type: application/json; charset=UTF-8");

// Test database connection
$conn = mysqli_connect("localhost", "root", "", "petpaw");

if (!$conn) {
    echo json_encode([
        "status" => "error",
        "message" => "Database connection failed: " . mysqli_connect_error()
    ]);
    exit;
}

mysqli_set_charset($conn, "utf8mb4");

// Test with sample data
$name = "Test Name";
$phone = "081234567890";
$pet = "Test Pet";
$type = "grooming";
$service = "g1";
$date = "2025-12-20";

// Test prepared statement
$stmt = mysqli_prepare($conn, "INSERT INTO bookings
        (customer_name, phone, pet_name, service_type, service_name, date, status)
        VALUES (?, ?, ?, ?, ?, ?, 'pending')");

if (!$stmt) {
    echo json_encode([
        "status" => "error",
        "message" => "Prepare statement failed: " . mysqli_error($conn)
    ]);
    exit;
}

mysqli_stmt_bind_param($stmt, 'ssssss', $name, $phone, $pet, $type, $service, $date);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "status" => "success",
        "message" => "Test booking inserted successfully",
        "booking_id" => mysqli_insert_id($conn)
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Execute statement failed: " . mysqli_stmt_error($stmt)
    ]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>
