<?php
try {
    $pdo = new PDO('sqlite:warehouse.db');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        token TEXT
    )");

    $hash = password_hash('admin', PASSWORD_DEFAULT);
    $token = bin2hex(random_bytes(16));
    $pdo->exec("INSERT OR IGNORE INTO users (username, password, token) VALUES ('admin', '$hash', '$token')");

    $pdo->exec("CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
    )");

    $pdo->exec("INSERT OR IGNORE INTO settings (key, value) VALUES ('warehouse_prefix', '01')");

    $pdo->exec("CREATE TABLE IF NOT EXISTS cells (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_key TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        cell_id INTEGER,
        status TEXT DEFAULT 'in_stock',
        issue_date TEXT
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS components (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER,
        name TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )");

    $pdo->exec("CREATE TABLE IF NOT EXISTS logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_key TEXT NOT NULL,
        action TEXT NOT NULL,
        details TEXT,
        user_id INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    echo "База даних успішно ініціалізована! Логін і пароль за замовчуванням: admin / admin";
} catch (PDOException $e) {
    echo "Помилка БД: " . $e->getMessage();
}
?>