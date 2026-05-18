import { useState } from 'react';
import { API_URL } from '../config';

export default function Login({ setToken, onCancel }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}?action=login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (res.ok) {
      setToken(data.token);
      localStorage.setItem('token', data.token);
    } else {
      alert(data.error || 'Помилка авторизації');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form onSubmit={handleLogin} className="bg-white p-8 shadow-md border border-gray-300 w-96">
        <h2 className="text-xl font-bold mb-6 text-center uppercase tracking-wider">Вхід в адмін-панель</h2>
        <input required type="text" placeholder="Логін" value={username} onChange={e => setUsername(e.target.value)} className="w-full border p-2 mb-4" />
        <input required type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} className="w-full border p-2 mb-6" />
        <div className="flex gap-2">
          {onCancel && <button type="button" onClick={onCancel} className="w-full bg-gray-200 text-gray-800 py-2 font-bold hover:bg-gray-300">Назад</button>}
          <button type="submit" className="w-full bg-blue-600 text-white py-2 font-bold hover:bg-blue-700">Увійти</button>
        </div>
      </form>
    </div>
  );
}