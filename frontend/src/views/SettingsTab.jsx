import { useState } from 'react';
import { API_URL } from '../config';


export default function SettingsTab({ cells, warehousePrefix, setWarehousePrefix, fetchWithAuth, fetchCells, fetchProducts, showModal, onLogout }) {
    const [newCellName, setNewCellName] = useState('');

    const updatePrefix = async (e) => {
        e.preventDefault();
        await fetchWithAuth(`${API_URL}?action=update_settings`, {
            method: 'POST',
            body: JSON.stringify({ prefix: warehousePrefix })
        });
        showModal('Префікс складу оновлено', 'alert');
    };

    const handleAddCell = async (e) => {
        e.preventDefault();
        await fetchWithAuth(`${API_URL}?action=add_cell`, { method: 'POST', body: JSON.stringify({ name: newCellName }) });
        setNewCellName('');
        fetchCells();
    };

    const handleDeleteCell = (id) => {
        showModal("Видалити комірку?", "confirm", async () => {
            await fetchWithAuth(`${API_URL}?action=delete_cell`, {
                method: 'POST',
                body: JSON.stringify({ id })
            });
            fetchCells();
            fetchProducts();
        });
    };

    return (
        <div className="grid grid-cols-2 gap-8">
            <div>
                <h2 className="text-lg font-bold mb-4 border-b pb-2">Комірки зберігання</h2>
                <form onSubmit={handleAddCell} className="flex gap-2 mb-4">
                    <input required type="text" placeholder="Назва комірки" value={newCellName} onChange={e => setNewCellName(e.target.value)} className="w-full border p-2" />
                    <button type="submit" className="bg-blue-600 text-white px-4 py-2">Створити</button>
                </form>

                <table className="w-full border-collapse border border-gray-300 text-left">
                    <thead>
                        <tr className="bg-slate-100">
                            <th className="border p-2">Назва</th>
                            <th className="border p-2 w-20">Дії</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cells.map(c => (
                            <tr key={c.id}>
                                <td className="border p-2">{c.name}</td>
                                <td className="border p-2 text-center"><button onClick={() => handleDeleteCell(c.id)} className="text-red-600 font-bold hover:underline">Видалити</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div>
                <h2 className="text-lg font-bold mb-4 border-b pb-2">Системні налаштування</h2>
                <form onSubmit={updatePrefix} className="bg-gray-50 p-4 border">
                    <label className="block text-sm font-medium mb-1">Номер поточного складу (префікс)</label>
                    <p className="text-xs text-gray-500 mb-2 pb-2">Використовується для формування ключа замовлення</p>
                    <div className="flex justify-around">
                        <input required type="text" maxLength="2" value={warehousePrefix} onChange={e => setWarehousePrefix(e.target.value)} className="w-24 border p-2 text-center font-mono" />
                        <button type="submit" className="bg-slate-700 text-white px-4 py-2">Зберегти</button>
                    </div>
                </form>
                <div className="flex flex-col items-end">
                    <button onClick={onLogout} className="bg-red-700 text-sm text-white hover:text-red-300 px-4 py-2 mt-5 mr-0">Вийти</button>
                </div>
            </div>
        </div>
    );
}