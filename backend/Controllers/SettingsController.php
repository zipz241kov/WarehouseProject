<?php
class SettingsController extends BaseController {
    public function getSettings() {
        $stmt = $this->pdo->query("SELECT value FROM settings WHERE key = 'warehouse_prefix'");
        Response::json(['prefix' => $stmt->fetchColumn()]);
    }

    public function updateSettings($data) {
        $stmt = $this->pdo->prepare("UPDATE settings SET value = :value WHERE key = 'warehouse_prefix'");
        $stmt->execute(['value' => $data['prefix']]);
        Response::json(['success' => true]);
    }
}
?>