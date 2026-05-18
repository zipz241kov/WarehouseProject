<?php
require_once __DIR__ . '/BaseModel.php';

class ProductModel extends BaseModel {
    public function getAll() {
        $stmt = $this->pdo->query("SELECT p.*, c.name as cell_name FROM products p LEFT JOIN cells c ON p.cell_id = c.id ORDER BY p.id DESC");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getComponents($productId) {
        $stmt = $this->pdo->prepare("SELECT name, quantity FROM components WHERE product_id = ?");
        $stmt->execute([$productId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getNextId() {
        $stmt = $this->pdo->query("SELECT MAX(id) FROM products");
        return intval($stmt->fetchColumn()) + 1;
    }

    public function add($productKey, $name, $cellId) {
        $stmt = $this->pdo->prepare("INSERT INTO products (product_key, name, cell_id) VALUES (?, ?, ?)");
        $stmt->execute([$productKey, $name, $cellId]);
        return $this->pdo->lastInsertId();
    }

    public function addComponent($productId, $name, $quantity) {
        $stmt = $this->pdo->prepare("INSERT INTO components (product_id, name, quantity) VALUES (?, ?, ?)");
        return $stmt->execute([$productId, $name, $quantity]);
    }

    public function updateCell($productKey, $cellId) {
        $stmt = $this->pdo->prepare("UPDATE products SET cell_id = ? WHERE product_key = ?");
        return $stmt->execute([$cellId, $productKey]);
    }

    public function detachFromCell($cellId) {
        $stmt = $this->pdo->prepare("UPDATE products SET cell_id = NULL WHERE cell_id = :id");
        return $stmt->execute(['id' => $cellId]);
    }

    public function issue($productKey) {
        $stmt = $this->pdo->prepare("UPDATE products SET status = 'issued', cell_id = NULL, issue_date = NOW() WHERE product_key = ?");
        return $stmt->execute([$productKey]);
    }

    public function getByKey($key) {
        $stmt = $this->pdo->prepare("SELECT p.*, c.name as cell_name FROM products p LEFT JOIN cells c ON p.cell_id = c.id WHERE p.product_key = ?");
        $stmt->execute([$key]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}
?>