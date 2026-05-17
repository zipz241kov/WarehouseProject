import { useState } from 'react';
import { API_URL } from '../config';

export default function InventoryTab({ products, cells, fetchWithAuth, fetchProducts, openHistory, setQrModal }) {
  const [filterKey, setFilterKey] = useState('');
  const [filterName, setFilterName] = useState('');
  const [filterCell, setFilterCell] = useState('');

  const handleUpdateProductCell = async (productKey, newCellId) => {
    await fetchWithAuth(`${API_URL}?action=update_product_cell`, {
      method: 'POST',
      body: JSON.stringify({ product_key: productKey, cell_id: newCellId })
    });
    fetchProducts();
  };

  const filteredProducts = products.filter(p => {
    const matchKey = p.product_key.toLowerCase().includes(filterKey.toLowerCase());
    const matchName = p.name.toLowerCase().includes(filterName.toLowerCase());
    const cellName = p.cell_name || 'Без комірки';
    const matchCell = cellName.toLowerCase().includes(filterCell.toLowerCase());
    return matchKey && matchName && matchCell;
  });

  return (
    <div>
      <h2 className="text-lg font-bold mb-4 border-b pb-2">Реєстр всіх замовлень</h2>
      
      <div className="flex gap-4 mb-4 bg-gray-50 p-3 border border-gray-300">
        <div className="flex-1">
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Фільтр за ключем</label>
          <input type="text" placeholder="Частина ключа..." value={filterKey} onChange={e => setFilterKey(e.target.value)} className="w-full border p-1 text-sm" />
        </div>
        <div className="flex-1">
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Фільтр за назвою</label>
          <input type="text" placeholder="Назва виробу..." value={filterName} onChange={e => setFilterName(e.target.value)} className="w-full border p-1 text-sm" />
        </div>
        <div className="flex-1">
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Фільтр за коміркою</label>
          <input type="text" placeholder="Назва комірки..." value={filterCell} onChange={e => setFilterCell(e.target.value)} className="w-full border p-1 text-sm" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-left text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th className="border p-2">Ключ</th>
              <th className="border p-2">Назва</th>
              <th className="border p-2 min-w-[200px]">Номенклатура</th>
              <th className="border p-2">Комірка зберігання</th>
              <th className="border p-2">Статус</th>
              <th className="border p-2">Дії</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(p => (
              <tr key={p.id} className={p.status === 'issued' ? 'bg-red-50 text-gray-600' : 'hover:bg-gray-50'}>
                <td className="border p-2 font-mono">{p.product_key}</td>
                <td className="border p-2 font-bold">{p.name}</td>
                <td className="border p-2">
                  {p.components.map((c, i) => <div key={i}>• {c.name}: {c.quantity}шт.</div>)}
                </td>
                <td className="border p-2">
                  {p.status === 'in_stock' ? (
                    <select 
                      value={p.cell_id || ''} 
                      onChange={(e) => handleUpdateProductCell(p.product_key, e.target.value)}
                      className="w-full border border-gray-300 p-1 text-sm bg-white cursor-pointer focus:outline-none focus:border-blue-500"
                    >
                      <option value="">-- Без комірки --</option>
                      {cells.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  ) : (
                    <span className="text-gray-500">{p.cell_name || 'Без комірки'}</span>
                  )}
                </td>
                <td className="border p-2">
                  {p.status === 'in_stock' ? 
                    <span className="text-green-600 font-bold">На складі</span> : 
                    <span className="text-red-700 text-xs">Видано<br/>{p.issue_date}</span>
                  }
                </td>
                <td className="border p-2 flex flex-col gap-1">
                  <button onClick={() => setQrModal({ isOpen: true, key: p.product_key })} className="bg-blue-100 text-blue-800 px-2 py-1 text-xs font-bold hover:bg-blue-200">QR-код</button>
                  <button onClick={() => openHistory(p.product_key)} className="bg-gray-200 text-gray-800 px-2 py-1 text-xs font-bold hover:bg-gray-300">Історія</button>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr><td colSpan="6" className="border p-4 text-center text-gray-500">За вашим запитом нічого не знайдено</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}