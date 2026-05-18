<?php
class SettingsController extends BaseController {
    private $settingsModel;

    public function __construct() {
        $this->settingsModel = new SettingsModel();
    }

    public function getSettings() {
        Response::json(['prefix' => $this->settingsModel->getPrefix()]);
    }

    public function updateSettings($data) {
        $this->settingsModel->updatePrefix($data['prefix']);
        Response::json(['success' => true]);
    }
}
?>