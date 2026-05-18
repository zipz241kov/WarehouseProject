export default function Header({ onLogout, onLoginClick, token, activeTab, setActiveTab }) {
  return (
    <>
      <header className="bg-slate-800 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold uppercase tracking-wider">
          Система обліку складу {token ? '' : '(Публічний доступ)'}
        </h1>
        <div className="flex gap-4 items-center">
          {token ? (
            <>
              <button onClick={onLogout} className="text-sm text-red-300 hover:text-red-100 underline">Вийти</button>
            </>
          ) : (
            <button onClick={onLoginClick} className="bg-blue-600 px-4 py-2 font-bold text-sm hover:bg-blue-700">Увійти в адмін-панель</button>
          )}
        </div>
      </header>

      <nav className="flex flex-wrap bg-slate-200 border-b border-gray-300">
        {token ? (
          [
            { id: 'receive', label: 'Прийом товару' },
            { id: 'search', label: 'Пошук та видача' },
            { id: 'inventory', label: 'Реєстр товарів' },
            { id: 'cells', label: 'Комірки та Налаштування' }
          ].map(tab => (
            <button key={tab.id}
              className={`p-4 font-semibold ${activeTab === tab.id ? 'bg-white border-t-2 border-blue-600 text-blue-700' : 'text-gray-600 hover:bg-slate-300'}`}
              onClick={() => setActiveTab(tab.id)}>
              {tab.label}
            </button>
          ))
        ) : (
          <button className="p-4 font-semibold bg-white border-t-2 border-blue-600 text-blue-700">
            Каталог наявної продукції
          </button>
        )}
      </nav>
    </>
  );
}