<?php
header("Content-Type: application/json; charset=utf-8");

// bisa pakai include "config.php"; kalau Anda punya file itu
$conn = mysqli_connect("localhost", "root", "", "petpaw_db");
if (!$conn) {
    echo json_encode([
        "status"  => "error",
        "message" => "DB connect failed: " . mysqli_connect_error()
    ]);
    exit;
}

$username = trim($_POST["username"] ?? "");
$password = trim($_POST["password"] ?? "");

if ($username === "" || $password === "") {
    echo json_encode([
        "status"  => "error",
        "message" => "Username dan password wajib diisi"
    ]);
    exit;
}

// Ambil user berdasarkan username
$stmt = mysqli_prepare($conn, "SELECT id, username, password FROM users WHERE username = ?");
mysqli_stmt_bind_param($stmt, "s", $username);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
$user = mysqli_fetch_assoc($result);

if (!$user) {
    echo json_encode([
        "status"  => "error",
        "message" => "User tidak ditemukan"
    ]);
} else {
    if (password_verify($password, $user["password"])) {
        echo json_encode([
            "status"  => "success",
            "message" => "Login berhasil",
            "user"    => [
                "id"       => $user["id"],
                "username" => $user["username"]
            ]
        ]);
    } else {
        echo json_encode([
            "status"  => "error",
            "message" => "Password salah"
        ]);
    }
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>