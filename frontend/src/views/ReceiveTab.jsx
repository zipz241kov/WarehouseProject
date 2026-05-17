import { useState } from 'react';
import { API_URL } from '../config';

export default function ReceiveTab({ cells, fetchWithAuth, fetchProducts, showModal }) {
  const [newProduct, setNewProduct] = useState({ name: '', cell_id: '' });
  const [components, setComponents] = useState([{ name: '', quantity: 1 }]);

  const handleComponentChange = (index, field, value) => {
    const newComps = [...components];
    newComps[index][field] = value;
    setComponents(newComps);
  };

  const addComponentRow = () => setComponents([...components, { name: '', quantity: 1 }]);
  const removeComponentRow = (index) => setComponents(components.filter((_, i) => i !== index));

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const payload = { ...newProduct, components };
    const res = await fetchWithAuth(`${API_URL}?action=add_product`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      setNewProduct({ name: '', cell_id: '' });
      setComponents([{ name: '', quantity: 1 }]);
      fetchProducts();
      showModal(`Товар прийнято. Ключ: ${data.product_key}`, 'alert');
    }
  };

  return (
    <div className='flex flex-col w-full'>
      <h2 className="text-lg font-bold mb-4 border-b pb-2">Форма прийому нового товару</h2>
      <form onSubmit={handleAddProduct} className="w-full">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Назва замовлення</label>
            <input required type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full border p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Комірка зберігання (необов'язково)</label>
            <select value={newProduct.cell_id} onChange={e => setNewProduct({...newProduct, cell_id: e.target.value})} className="w-full border p-2">
              <option value="">-- Без комірки --</option>
              {cells.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="mb-6 bg-gray-50 p-4 border">
          <h3 className="font-bold mb-2">Номенклатура</h3>
          {components.map((comp, index) => (
            <div key={index} className="flex gap-2 mb-2 items-center">
              <input required type="text" placeholder="Назва деталі" value={comp.name} onChange={e => handleComponentChange(index, 'name', e.target.value)} className="flex-grow border p-2" />
              <input required type="number" min="1" value={comp.quantity} onChange={e => handleComponentChange(index, 'quantity', parseInt(e.target.value))} className="w-24 border p-2" />
              <span className="text-sm">шт.</span>
              {components.length > 1 && (
                <button type="button" onClick={() => removeComponentRow(index)} className="text-red-600 px-2 font-bold">✕</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addComponentRow} className="text-blue-600 font-semibold text-sm mt-2">+ Додати рядок</button>
        </div>

        <button type="submit" className="bg-blue-600 text-white px-6 py-2 font-bold hover:bg-blue-700">Зареєструвати надходження</button>
      </form>
    </div>
  );
}