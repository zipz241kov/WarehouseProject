<?php
class AuthController extends BaseController {
    private $userModel;

    public function __construct() {
        $this->userModel = new UserModel();
    }

    public function login($data) {
        if (empty($data['username']) || empty($data['password'])) {
            Response::error('Введіть логін та пароль', 400);
        }

        $user = $this->userModel->getByUsername($data['username']);

        if ($user && password_verify($data['password'], $user['password'])) {
            Response::json(['token' => $user['token'], 'username' => $user['username']]);
        }

        Response::error('Невірні дані для входу', 401);
    }
}
?>