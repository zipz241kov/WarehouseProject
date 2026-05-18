<?php
class CellController extends BaseController {
    private $cellModel;
    private $productModel;

    public function __construct() {
        $this->cellModel = new CellModel();
        $this->productModel = new ProductModel();
    }

    public function getCells() {
        Response::json($this->cellModel->getAll());
    }

    public function addCell($data) {
        if (empty($data['name'])) Response::error('Назва обов\'язкова');
        $this->cellModel->add($data['name']);
        Response::json(['success' => true]);
    }

    public function deleteCell($data) {
        $this->cellModel->delete($data['id']);
        $this->productModel->detachFromCell($data['id']);
        Response::json(['success' => true]);
    }
}
?>