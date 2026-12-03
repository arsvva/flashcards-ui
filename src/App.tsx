import React, { useState, useEffect } from 'react'
import './App.css'

interface Card {
  id: number;
  question: string;
  answer: string;
}

function App() {
  const [serverUrl, setServerUrl] = useState<string>('');
  const [inputUrl, setInputUrl] = useState<string>('');
  const [cards, setCards] = useState<Card[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const savedUrl = localStorage.getItem('server_url');
    if (savedUrl) {
      setServerUrl(savedUrl);
      void fetchCards(savedUrl);
    }
  }, []);

  const fetchCards = async (url: string) => {
    try {
      const response = await fetch(`${url}/cards`);
      if (!response.ok) throw new Error('Ошибка сервера');
      const data = await response.json();
      setCards(data);
      setError('');
    } catch {
      setError('Не удалось подключиться к серверу. Проверьте адрес.');
    }
  };

  const saveUrl = () => {
    localStorage.setItem('server_url', inputUrl);
    setServerUrl(inputUrl);
    void fetchCards(inputUrl);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Карточки (Lab 7)</h1>

      {!serverUrl ? (
        <div>
          <h2>Введите адрес сервера (из ЛР6)</h2>
          <input
            type="text"
            placeholder="http://localhost:8000"
            value={inputUrl}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputUrl(e.target.value)}
          />
          <button onClick={saveUrl}>Подключиться</button>
        </div>
      ) : (
        <div>
          <p>Текущий сервер: <b>{serverUrl}</b> <button onClick={() => { localStorage.removeItem('server_url'); setServerUrl(''); }}>Сменить</button></p>
          {error && <p style={{ color: 'red' }}>{error}</p>}

          <h2>Список карточек:</h2>
          {cards.length === 0 ? <p>Карточек пока нет.</p> : (
            <ul>
              {cards.map((card: Card) => (
                <li key={card.id}><b>{card.question}</b> - {card.answer}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;