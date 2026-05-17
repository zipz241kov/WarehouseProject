import { QRCodeCanvas } from 'qrcode.react';

export default function Modals({ modal, closeModal, handleModalConfirm, qrModal, setQrModal, historyModal, setHistoryModal }) {
  return (
    <>
      {modal.isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 shadow-xl border border-gray-300 min-w-[320px] max-w-md">
            <p className="mb-6 text-lg text-gray-800 pb-3">{modal.message}</p>
            <div className="flex justify-end gap-3">
              {modal.type === 'confirm' && (
                <button onClick={closeModal} className="px-4 py-2 bg-gray-200 text-gray-800 hover:bg-gray-300 font-bold">Скасувати</button>
              )}
              <button onClick={handleModalConfirm} className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 font-bold">
                {modal.type === 'confirm' ? 'Підтвердити' : 'ОК'}
              </button>
            </div>
          </div>
        </div>
      )}

      {qrModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 shadow-xl border border-gray-300 flex flex-col items-center">
            <h3 className="font-bold mb-4">QR-код замовлення</h3>
            <QRCodeCanvas value={qrModal.key} size={200} />
            <p className="mt-4 font-mono text-lg bg-gray-100 px-3 py-1">{qrModal.key}</p>
            <button onClick={() => setQrModal({ isOpen: false, key: '' })} className="mt-6 px-6 py-2 bg-slate-800 text-white font-bold w-full">Закрити</button>
          </div>
        </div>
      )}

      {historyModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 shadow-xl border border-gray-300 w-full max-w-2xl">
            <h3 className="font-bold text-lg mb-4 border-b pb-2">Історія операцій: <span className="font-mono text-blue-700">{historyModal.key}</span></h3>
            <div className="max-h-[60vh] overflow-y-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border p-2">Дата та час</th>
                    <th className="border p-2">Дія</th>
                    <th className="border p-2">Деталі</th>
                    <th className="border p-2">Користувач</th>
                  </tr>
                </thead>
                <tbody>
                  {historyModal.logs.map(log => (
                    <tr key={log.id} className="hover:bg-gray-50">
                      <td className="border p-2 text-gray-600">{log.created_at}</td>
                      <td className="border p-2 font-bold">{log.action}</td>
                      <td className="border p-2">{log.details}</td>
                      <td className="border p-2 font-mono bg-gray-100">{log.username || '—'}</td>
                    </tr>
                  ))}
                  {historyModal.logs.length === 0 && <tr><td colSpan="4" className="border p-2 text-center text-gray-500">Історія порожня</td></tr>}
                </tbody>
              </table>
            </div>
            <button onClick={() => setHistoryModal({ isOpen: false, key: '', logs: [] })} className="mt-4 px-6 py-2 bg-slate-800 text-white font-bold w-full">Закрити</button>
          </div>
        </div>
      )}
    </>
  );
}