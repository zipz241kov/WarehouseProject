<?php
require_once __DIR__ . '/BaseModel.php';

class CellModel extends BaseModel {
    public function getAll() {
        $stmt = $this->pdo->query("SELECT * FROM cells");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getNameById($id) {
        if (!$id) return 'Без комірки';
        $stmt = $this->pdo->prepare("SELECT name FROM cells WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetchColumn() ?: 'Без комірки';
    }

    public function add($name) {
        $stmt = $this->pdo->prepare("INSERT INTO cells (name) VALUES (:name)");
        return $stmt->execute(['name' => $name]);
    }

    public function delete($id) {
        $stmt = $this->pdo->prepare("DELETE FROM cells WHERE id = :id");
        return $stmt->execute(['id' => $id]);
    }
}
?>