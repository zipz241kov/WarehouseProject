<?php
class Response {
    public static function json($data, $statusCode = 200) {
        ob_clean();
        http_response_code($statusCode);
        echo json_encode($data);
        exit;
    }

    public static function error($message, $statusCode = 400) {
        self::json(['error' => $message], $statusCode);
    }
}
?>