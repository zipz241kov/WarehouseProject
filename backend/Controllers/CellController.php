<?php
class CellController extends BaseController {
    public function getCells() {
        $stmt = $this->pdo->query("SELECT * FROM cells");
        Response::json($stmt->fetchAll(PDO::FETCH_ASSOC));
    }

    public function addCell($data) {
        if (empty($data['name'])) Response::error('Назва обов\'язкова');
        $stmt = $this->pdo->prepare("INSERT INTO cells (name) VALUES (:name)");
        $stmt->execute(['name' => $data['name']]);
        Response::json(['success' => true]);
    }

    public function deleteCell($data) {
        $stmt = $this->pdo->prepare("DELETE FROM cells WHERE id = :id");
        $stmt->execute(['id' => $data['id']]);
        $this->pdo->prepare("UPDATE products SET cell_id = NULL WHERE cell_id = :id")->execute(['id' => $data['id']]);
        Response::json(['success' => true]);
    }
}
?>