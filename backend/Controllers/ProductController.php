<?php
class ProductController extends BaseController {
    private $productModel;
    private $cellModel;
    private $logModel;
    private $settingsModel;

    public function __construct() {
        $this->productModel = new ProductModel();
        $this->cellModel = new CellModel();
        $this->logModel = new LogModel();
        $this->settingsModel = new SettingsModel();
    }

    public function getProducts() {
        $products = $this->productModel->getAll();
        foreach ($products as &$product) {
            $product['components'] = $this->productModel->getComponents($product['id']);
        }
        Response::json($products);
    }

    public function addProduct($data, $userId) {
        if (empty($data['name'])) Response::error('Назва обов\'язкова');

        $database = Database::getInstance()->getConnection();
        $database->beginTransaction();

        try {
            $prefix = $this->settingsModel->getPrefix() ?: '01';
            $nextNum = $this->productModel->getNextId();
            $productKey = $prefix . '-' . str_pad($nextNum, 8, '0', STR_PAD_LEFT);
            $cellId = !empty($data['cell_id']) ? $data['cell_id'] : null;

            $productId = $this->productModel->add($productKey, $data['name'], $cellId);

            if (!empty($data['components']) && is_array($data['components'])) {
                foreach ($data['components'] as $comp) {
                    $this->productModel->addComponent($productId, $comp['name'], $comp['quantity']);
                }
            }

            $cellName = $this->cellModel->getNameById($cellId);
            $this->logModel->add($productKey, 'Створення', "Прийнято на склад. Комірка: $cellName", $userId);

            $database->commit();
            Response::json(['success' => true, 'product_key' => $productKey]);
        } catch (Exception $e) {
            $database->rollBack();
            Response::error($e->getMessage(), 500);
        }
    }

    public function updateProductCell($data, $userId) {
        $cellId = !empty($data['cell_id']) ? $data['cell_id'] : null;
        $cellName = $this->cellModel->getNameById($cellId);

        $this->productModel->updateCell($data['product_key'], $cellId);
        $this->logModel->add($data['product_key'], 'Переміщення', "Переміщено в: $cellName", $userId);

        Response::json(['success' => true]);
    }

    public function issueProduct($data, $userId) {
        $this->productModel->issue($data['product_key']);
        $this->logModel->add($data['product_key'], 'Видача', "Товар видано клієнту", $userId);

        Response::json(['success' => true]);
    }

    public function searchProduct($key) {
        $product = $this->productModel->getByKey($key);

        if ($product) {
            $product['components'] = $this->productModel->getComponents($product['id']);
            Response::json($product);
        } else {
            Response::error('Замовлення не знайдено', 404);
        }
    }

    public function getHistory($key) {
        Response::json($this->logModel->getByProductKey($key));
    }
}
?>