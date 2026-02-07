<?php
header("Content-Type: application/json; charset=utf-8");

// Koneksi database
$conn = mysqli_connect("localhost", "root", "", "petpaw_db");
if (!$conn) {
    echo json_encode([
        "status"  => "error",
        "message" => "DB connect failed: " . mysqli_connect_error()
    ]);
    exit;
}

$username = $_POST["username"] ?? "";
$password = $_POST["password"] ?? "";

$username = trim($username);
$password = trim($password);

if ($username === "" || $password === "") {
    echo json_encode([
        "status"  => "error",
        "message" => "Username dan password wajib diisi"
    ]);
    exit;
}

// (opsional) pastikan tabel users ada
$createSql = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

if (!mysqli_query($conn, $createSql)) {
    echo json_encode([
        "status"  => "error",
        "message" => "Gagal inisialisasi tabel: " . mysqli_error($conn)
    ]);
    exit;
}

// Cek duplikat username
$stmt = mysqli_prepare($conn, "SELECT id FROM users WHERE username = ?");
mysqli_stmt_bind_param($stmt, "s", $username);
mysqli_stmt_execute($stmt);
mysqli_stmt_store_result($stmt);

if (mysqli_stmt_num_rows($stmt) > 0) {
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
    echo json_encode([
        "status"  => "error",
        "message" => "Username sudah digunakan"
    ]);
    exit;
}
mysqli_stmt_close($stmt);

// Hash password
$hashed = password_hash($password, PASSWORD_DEFAULT);

// Insert user baru
$stmt = mysqli_prepare($conn, "INSERT INTO users (username, password, created_at) VALUES (?, ?, NOW())");
mysqli_stmt_bind_param($stmt, "ss", $username, $hashed);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "status"  => "success",
        "message" => "Akun berhasil dibuat. Silakan login."
    ]);
} else {
    echo json_encode([
        "status"  => "error",
        "message" => "Insert failed: " . mysqli_error($conn)
    ]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>