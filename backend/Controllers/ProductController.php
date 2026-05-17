<?php
class ProductController extends BaseController {
    private function addLog($key, $action, $details, $userId) {
        $stmt = $this->pdo->prepare("INSERT INTO logs (product_key, action, details, user_id, created_at) VALUES (?, ?, ?, ?, datetime('now', 'localtime'))");
        $stmt->execute([$key, $action, $details, $userId]);
    }

    private function getCellName($id) {
        if (!$id) return 'Без комірки';
        $stmt = $this->pdo->prepare("SELECT name FROM cells WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetchColumn() ?: 'Без комірки';
    }

    public function getProducts() {
        $stmt = $this->pdo->query("SELECT p.*, c.name as cell_name FROM products p LEFT JOIN cells c ON p.cell_id = c.id ORDER BY p.id DESC");
        $products = $stmt->fetchAll(PDO::FETCH_ASSOC);

        foreach ($products as &$product) {
            $cStmt = $this->pdo->prepare("SELECT name, quantity FROM components WHERE product_id = :id");
            $cStmt->execute(['id' => $product['id']]);
            $product['components'] = $cStmt->fetchAll(PDO::FETCH_ASSOC);
        }
        Response::json($products);
    }

    public function addProduct($data, $userId) {
        if (empty($data['name'])) Response::error('Назва обов\'язкова');

        $this->pdo->beginTransaction();

        $prefix = $this->pdo->query("SELECT value FROM settings WHERE key = 'warehouse_prefix'")->fetchColumn() ?: '01';
        $nextNum = intval($this->pdo->query("SELECT MAX(id) FROM products")->fetchColumn()) + 1;
        $productKey = $prefix . '-' . str_pad($nextNum, 8, '0', STR_PAD_LEFT);
        $cell_id = !empty($data['cell_id']) ? $data['cell_id'] : null;

        $stmt = $this->pdo->prepare("INSERT INTO products (product_key, name, cell_id) VALUES (?, ?, ?)");
        $stmt->execute([$productKey, $data['name'], $cell_id]);
        $productId = $this->pdo->lastInsertId();

        if (!empty($data['components']) && is_array($data['components'])) {
            $cStmt = $this->pdo->prepare("INSERT INTO components (product_id, name, quantity) VALUES (?, ?, ?)");
            foreach ($data['components'] as $comp) {
                $cStmt->execute([$productId, $comp['name'], $comp['quantity']]);
            }
        }

        $cellName = $this->getCellName($cell_id);
        $this->addLog($productKey, 'Створення', "Прийнято на склад. Комірка: $cellName", $userId);

        $this->pdo->commit();
        Response::json(['success' => true, 'product_key' => $productKey]);
    }

    public function updateProductCell($data, $userId) {
        $cell_id = !empty($data['cell_id']) ? $data['cell_id'] : null;
        $cellName = $this->getCellName($cell_id);

        $stmt = $this->pdo->prepare("UPDATE products SET cell_id = ? WHERE product_key = ?");
        $stmt->execute([$cell_id, $data['product_key']]);

        $this->addLog($data['product_key'], 'Переміщення', "Переміщено в: $cellName", $userId);
        Response::json(['success' => true]);
    }

    public function issueProduct($data, $userId) {
        $stmt = $this->pdo->prepare("UPDATE products SET status = 'issued', cell_id = NULL, issue_date = datetime('now', 'localtime') WHERE product_key = ?");
        $stmt->execute([$data['product_key']]);

        $this->addLog($data['product_key'], 'Видача', "Товар видано клієнту", $userId);
        Response::json(['success' => true]);
    }

    public function searchProduct($key) {
        $stmt = $this->pdo->prepare("SELECT p.*, c.name as cell_name FROM products p LEFT JOIN cells c ON p.cell_id = c.id WHERE p.product_key = ?");
        $stmt->execute([$key]);
        $product = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($product) {
            $cStmt = $this->pdo->prepare("SELECT name, quantity FROM components WHERE product_id = ?");
            $cStmt->execute([$product['id']]);
            $product['components'] = $cStmt->fetchAll(PDO::FETCH_ASSOC);
            Response::json($product);
        } else {
            Response::error('Замовлення не знайдено', 404);
        }
    }

    public function getHistory($key) {
        $stmt = $this->pdo->prepare("SELECT l.*, u.username FROM logs l LEFT JOIN users u ON l.user_id = u.id WHERE l.product_key = ? ORDER BY l.id DESC");
        $stmt->execute([$key]);
        Response::json($stmt->fetchAll(PDO::FETCH_ASSOC));
    }
}
?>