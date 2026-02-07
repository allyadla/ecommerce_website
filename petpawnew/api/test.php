<?php
header("Content-Type: application/json");
echo json_encode([
    "status" => "ok",
    "message" => "API test - server is running",
    "php_version" => phpversion(),
    "timestamp" => date("Y-m-d H:i:s")
]);
?>
