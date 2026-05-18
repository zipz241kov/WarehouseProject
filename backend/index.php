<?php
ob_start();

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { exit(0); }

require_once 'Core/Database.php';
require_once 'Core/Response.php';
require_once 'Core/Auth.php';

require_once 'Models/BaseModel.php';
require_once 'Models/UserModel.php';
require_once 'Models/SettingsModel.php';
require_once 'Models/CellModel.php';
require_once 'Models/ProductModel.php';
require_once 'Models/LogModel.php';

require_once 'Controllers/BaseController.php';
require_once 'Controllers/AuthController.php';
require_once 'Controllers/SettingsController.php';
require_once 'Controllers/CellController.php';
require_once 'Controllers/ProductController.php';

$action = $_GET['action'] ?? '';
$data = json_decode(file_get_contents("php://input"), true);

try {
    if ($action === 'get_products') {
        (new ProductController())->getProducts();
    }

    if ($action === 'login') {
        (new AuthController())->login($data);
    }

    $userId = Auth::check();

    switch ($action) {
        case 'get_settings':
            (new SettingsController())->getSettings();
            break;
        case 'update_settings':
            (new SettingsController())->updateSettings($data);
            break;

        case 'get_cells':
            (new CellController())->getCells();
            break;
        case 'add_cell':
            (new CellController())->addCell($data);
            break;
        case 'delete_cell':
            (new CellController())->deleteCell($data);
            break;

        case 'add_product':
            (new ProductController())->addProduct($data, $userId);
            break;
        case 'update_product_cell':
            (new ProductController())->updateProductCell($data, $userId);
            break;
        case 'issue_product':
            (new ProductController())->issueProduct($data, $userId);
            break;
        case 'search_product':
            (new ProductController())->searchProduct($_GET['key'] ?? '');
            break;
        case 'get_history':
            (new ProductController())->getHistory($_GET['key'] ?? '');
            break;

        default:
            Response::error('Невідома дія', 404);
    }
} catch (Exception $e) {
    Response::error($e->getMessage(), 500);
}
?>