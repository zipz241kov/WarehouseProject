import { useState, useEffect } from 'react';
import { API_URL } from './config';
import Login from './components/Login';
import Header from './components/Header';
import Modals from './components/Modals';
import ReceiveTab from './views/ReceiveTab';
import SearchTab from './views/SearchTab';
import InventoryTab from './views/InventoryTab';
import SettingsTab from './views/SettingsTab';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [showLogin, setShowLogin] = useState(false);
  const [activeTab, setActiveTab] = useState('inventory');

  const [cells, setCells] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehousePrefix, setWarehousePrefix] = useState('');

  const [modal, setModal] = useState({ isOpen: false, message: '', type: 'alert', onConfirm: null });
  const [qrModal, setQrModal] = useState({ isOpen: false, key: '' });
  const [historyModal, setHistoryModal] = useState({ isOpen: false, key: '', logs: [] });

  const fetchWithAuth = async (url, options = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers
    };
    const res = await fetch(url, { ...options, headers });
    if (res.status === 401) handleLogout();
    return res;
  };

  const loadPublicProducts = async () => {
    const res = await fetch(`${API_URL}?action=get_products`);
    if (res.ok) setProducts(await res.json());
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('token');
    setActiveTab('inventory');
  };

  const showModal = (message, type = 'alert', onConfirm = null) => setModal({ isOpen: true, message, type, onConfirm });
  const closeModal = () => setModal({ isOpen: false, message: '', type: 'alert', onConfirm: null });
  const handleModalConfirm = () => { const action = modal.onConfirm; closeModal(); if (action) action(); };

  const fetchSettings = async () => {
    const res = await fetchWithAuth(`${API_URL}?action=get_settings`);
    if (res.ok) setWarehousePrefix((await res.json()).prefix);
  };
  const fetchCells = async () => {
    const res = await fetchWithAuth(`${API_URL}?action=get_cells`);
    if (res.ok) setCells(await res.json());
  };
  const fetchProducts = async () => {
    const res = await fetchWithAuth(`${API_URL}?action=get_products`);
    if (res.ok) setProducts(await res.json());
  };
  const openHistory = async (key) => {
    const res = await fetchWithAuth(`${API_URL}?action=get_history&key=${key}`);
    if (res.ok) setHistoryModal({ isOpen: true, key, logs: await res.json() });
  };

  useEffect(() => {
    if (token) {
      fetchCells();
      fetchProducts();
      fetchSettings();
      setActiveTab('receive');
    } else {
      loadPublicProducts();
      setActiveTab('inventory');
    }
  }, [token]);

  if (showLogin && !token) {
    return <Login
      setToken={(t) => { setToken(t); setShowLogin(false); }}
      onCancel={() => setShowLogin(false)}
    />;
  }

  return (
    <div className="min-h-screen p-8 bg-gray-100 font-sans relative">
      <div className="max-w-6xl mx-auto bg-white shadow-md border border-gray-300">

        <Header
          onLogout={handleLogout}
          onLoginClick={() => setShowLogin(true)}
          token={token}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <main className="p-6">
          {activeTab === 'receive' && token && (
            <ReceiveTab cells={cells} fetchWithAuth={fetchWithAuth} fetchProducts={fetchProducts} showModal={showModal} />
          )}

          {activeTab === 'search' && token && (
            <SearchTab fetchWithAuth={fetchWithAuth} fetchProducts={fetchProducts} showModal={showModal} openHistory={openHistory} setQrModal={setQrModal} />
          )}

          {activeTab === 'inventory' && (
            <InventoryTab
              products={products}
              cells={cells}
              fetchWithAuth={fetchWithAuth}
              fetchProducts={fetchProducts}
              openHistory={openHistory}
              setQrModal={setQrModal}
              isAdmin={!!token}
            />
          )}

          {activeTab === 'cells' && token && (
            <SettingsTab cells={cells} warehousePrefix={warehousePrefix} setWarehousePrefix={setWarehousePrefix} fetchWithAuth={fetchWithAuth} fetchCells={fetchCells} fetchProducts={fetchProducts} showModal={showModal} />
          )}
        </main>
      </div>

      <Modals modal={modal} closeModal={closeModal} handleModalConfirm={handleModalConfirm} qrModal={qrModal} setQrModal={setQrModal} historyModal={historyModal} setHistoryModal={setHistoryModal} />
    </div>
  );
}