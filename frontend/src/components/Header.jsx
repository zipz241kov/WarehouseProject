export default function Header({ activeTab, setActiveTab }) {
  return (
    <>
      <header className="bg-slate-800 text-white p-4 flex items-center">
        <h1 className="flex-1 text-xl font-bold uppercase tracking-wider">Система обліку складу меблів</h1>
      </header>

      <nav className="flex flex-wrap bg-slate-200 border-b border-gray-300">
        {[
          { id: 'receive', label: 'Прийом товару' },
          { id: 'search', label: 'Пошук та видача' },
          { id: 'inventory', label: 'Реєстр товарів' },
          { id: 'cells', label: 'Комірки та Налаштування' }
        ].map(tab => (
          <button key={tab.id}
            className={`flex-1 p-4 font-semibold ${activeTab === tab.id ? 'bg-white border-t-2 border-blue-600 text-blue-700' : 'text-gray-600 hover:bg-slate-300'}`}
            onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </nav>
    </>
  );
}