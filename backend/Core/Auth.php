<?php
class Auth {
    public static function check() {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';

        if (!$authHeader) {
            Response::error('Необхідна авторизація', 401);
        }

        $token = str_replace('Bearer ', '', $authHeader);
        $pdo = Database::getInstance()->getConnection();

        $stmt = $pdo->prepare("SELECT id FROM users WHERE token = ?");
        $stmt->execute([$token]);
        $userId = $stmt->fetchColumn();

        if (!$userId) {
            Response::error('Недійсний токен', 401);
        }

        return $userId;
    }
}
?>