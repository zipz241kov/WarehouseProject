import { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { API_URL } from '../config';

export default function SearchTab({ fetchWithAuth, fetchProducts, showModal, openHistory, setQrModal }) {
  const [searchKey, setSearchKey] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await fetchWithAuth(`${API_URL}?action=search_product&key=${searchKey}`);
    const data = await res.json();
    setSearchResult(res.ok ? data : null);
    if(!res.ok) showModal(data.error, 'alert');
  };

  const handleIssueProduct = (key) => {
    showModal("Підтвердити видачу товару?", "confirm", async () => {
      await fetchWithAuth(`${API_URL}?action=issue_product`, {
        method: 'POST',
        body: JSON.stringify({ product_key: key })
      });
      setSearchResult(null);
      fetchProducts();
      showModal('Товар видано', 'alert');
    });
  };

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-lg font-bold mb-4 border-b pb-2">Видача товару</h2>
      <form onSubmit={handleSearch} className="flex gap-2 mb-6 max-w-md">
        <input required type="text" placeholder="Ключ (00-00000000)" value={searchKey} onChange={e => setSearchKey(e.target.value)} className="w-full border p-2 uppercase font-mono" />
        <button type="submit" className="bg-slate-700 text-white px-4 py-2">Знайти</button>
      </form>

      {searchResult && (
        <div className="border border-gray-300 p-4 bg-gray-50 flex gap-6 w-full">
          <div className="flex-grow">
            <div className="grid grid-cols-2 gap-4 mb-4 max-w-md text-left">
              <p><strong>Ключ:</strong> <span className="font-mono bg-gray-200 px-1">{searchResult.product_key}</span></p>
              <p><strong>Назва:</strong> {searchResult.name}</p>
              <p><strong>Статус:</strong> {searchResult.status === 'in_stock' ? <span className="text-green-700 font-bold">На складі</span> : <span className="text-red-600">Видано ({searchResult.issue_date})</span>}</p>
              <p><strong>Комірка:</strong> {searchResult.cell_name || 'Без комірки'}</p>
            </div>
            
            <div>
              <strong>Номенклатура:</strong>
              <ul className="list-disc pl-5 mt-1 bg-white border p-3">
                {searchResult.components.map((c, i) => (
                  <li key={i} className="ml-5 text-left">{c.name} — <strong>{c.quantity} шт.</strong></li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex gap-2">
              {searchResult.status === 'in_stock' && (
                <button onClick={() => handleIssueProduct(searchResult.product_key)} className="bg-green-600 text-white px-6 py-2 font-bold hover:bg-green-700">
                  Оформити видачу
                </button>
              )}
              <button onClick={() => openHistory(searchResult.product_key)} className="bg-slate-200 text-slate-800 px-4 py-2 font-bold border border-slate-300 hover:bg-slate-300">
                Історія
              </button>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-white border border-gray-200">
            <QRCodeCanvas value={searchResult.product_key} size={128} />
            <span className="text-xs mt-2 text-gray-500 font-mono">{searchResult.product_key}</span>
          </div>
        </div>
      )}
    </div>
  );
}