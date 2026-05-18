<?php
require_once __DIR__ . '/BaseModel.php';

class SettingsModel extends BaseModel {
    public function getPrefix() {
        $stmt = $this->pdo->query("SELECT value FROM settings WHERE `key` = 'warehouse_prefix'");
        return $stmt->fetchColumn();
    }

    public function updatePrefix($prefix) {
        $stmt = $this->pdo->prepare("UPDATE settings SET value = :value WHERE `key` = 'warehouse_prefix'");
        return $stmt->execute(['value' => $prefix]);
    }
}
?>