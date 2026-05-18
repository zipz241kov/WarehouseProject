<?php
$host = 'localhost';
$port = '3306';
$db   = 'warehouse_db';
$user = 'root';
$pass = 'password';

try {
    $pdo = new PDO("mysql:host=$host;port=$port;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$db`");
    $pdo->exec("USE `$db`");

    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        token VARCHAR(255)
    )");

    $hash = password_hash('admin', PASSWORD_DEFAULT);
    $token = bin2hex(random_bytes(16));
    $pdo->exec("INSERT IGNORE INTO users (username, password, token) VALUES ('admin', '$hash', '$token')");

    $pdo->exec("CREATE TABLE IF NOT EXISTS settings (
        `key` VARCHAR(255) PRIMARY KEY,
        `value` VARCHAR(255)
    )");

    $pdo->exec("INSERT IGNORE INTO settings (`key`, `value`) VALUES ('warehouse_prefix', '01')");

    $pdo->exec("CREATE TABLE IF NOT EXISTS cells (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_key VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        cell_id INT NULL,
        status VARCHAR(50) DEFAULT 'in_stock',
        issue_date DATETIME NULL
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS components (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        quantity INT NOT NULL,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_key VARCHAR(255) NOT NULL,
        action VARCHAR(255) NOT NULL,
        details TEXT,
        user_id INT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    echo "База даних MySQL успішно ініціалізована!";
} catch (PDOException $e) {
    echo $e->getMessage();
}
?>