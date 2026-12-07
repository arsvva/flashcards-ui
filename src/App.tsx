import { useState, useEffect } from 'react'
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
      
      // Если сервер вернул 404, значит карточек нет (или маршрут не найден)
      // Мы не считаем это ошибкой подключения.
      if (response.status === 404) {
        setCards([]);
        setError('');
        return;
      }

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
    <div className="container">
      <h1>Карточки (Lab 7)</h1>
      
      {!serverUrl ? (
        <div>
          <p style={{textAlign: 'center', color: '#6b7280', marginBottom: '15px'}}>Введите адрес сервера из ЛР6</p>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="http://localhost:8000" 
              value={inputUrl}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputUrl(e.target.value)}
            />
            <button onClick={saveUrl}>Подключиться</button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', fontSize: '14px', color: '#6b7280'}}>
            <span>Сервер: <b>{serverUrl}</b></span>
            <button style={{padding: '5px 10px', fontSize: '12px', backgroundColor: '#ef4444'}} onClick={() => { localStorage.removeItem('server_url'); setServerUrl(''); setCards([]); }}>Сменить</button>
          </div>
          
          {error && <p style={{ color: '#ef4444', textAlign: 'center' }}>{error}</p>}
          
          <h2 style={{color: '#374151', fontSize: '20px', marginBottom: '15px'}}>Список карточек:</h2>
          {cards.length === 0 ? <p style={{textAlign: 'center', color: '#9ca3af'}}>Карточек пока нет.</p> : (
            <div>
              {cards.map((card: Card) => (
                <div key={card.id} className="card-item">
                  <div className="card-question">{card.question}</div>
                  <div className="card-answer">{card.answer}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
