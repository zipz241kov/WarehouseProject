<?php
class AuthController extends BaseController {
    public function login($data) {
        if (empty($data['username']) || empty($data['password'])) {
            Response::error('Введіть логін та пароль', 400);
        }

        $stmt = $this->pdo->prepare("SELECT * FROM users WHERE username = ?");
        $stmt->execute([$data['username']]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($data['password'], $user['password'])) {
            Response::json(['token' => $user['token'], 'username' => $user['username']]);
        }

        Response::error('Невірні дані для входу', 401);
    }
}
?>