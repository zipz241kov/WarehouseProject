<?php
require_once __DIR__ . '/BaseModel.php';

class LogModel extends BaseModel {
    public function add($key, $action, $details, $userId) {
        $stmt = $this->pdo->prepare("INSERT INTO logs (product_key, action, details, user_id, created_at) VALUES (?, ?, ?, ?, NOW())");
        return $stmt->execute([$key, $action, $details, $userId]);
    }

    public function getByProductKey($key) {
        $stmt = $this->pdo->prepare("SELECT l.*, u.username FROM logs l LEFT JOIN users u ON l.user_id = u.id WHERE l.product_key = ? ORDER BY l.id DESC");
        $stmt->execute([$key]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
?>