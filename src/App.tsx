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
  
  // Состояния для новой карточки
  const [newQuestion, setNewQuestion] = useState<string>('');
  const [newAnswer, setNewAnswer] = useState<string>('');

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

  const resetServer = () => {
    localStorage.removeItem('server_url');
    setServerUrl('');
    setCards([]);
  }

  // Функция для добавления новой карточки
  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion || !newAnswer) return;

    try {
      const response = await fetch(`${serverUrl}/cards`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: Date.now(), // Генерируем уникальный ID на основе времени
          question: newQuestion,
          answer: newAnswer
        })
      });

      if (response.ok) {
        setNewQuestion('');
        setNewAnswer('');
        void fetchCards(serverUrl); // Обновляем список
      } else {
        alert('Ошибка при добавлении карточки');
      }
    } catch {
      alert('Не удалось связаться с сервером');
    }
  };

  return (
    <div className="app-container">
      <h1>Карточки (Lab 7)</h1>
      
      {!serverUrl ? (
        <div>
          <p style={{color: '#666', marginBottom: '15px'}}>Введите адрес сервера (из ЛР6)</p>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="http://127.0.0.1:8000" 
              value={inputUrl}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputUrl(e.target.value)}
            />
            <button onClick={saveUrl}>Подключиться</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="status-bar">
            <span>Сервер: <b>{serverUrl.replace('http://', '')}</b></span>
            <button className="btn-change" onClick={resetServer}>Сменить</button>
          </div>
          
          {error && <div className="error-text">{error}</div>}

          {/* Форма добавления новой карточки */}
          <form onSubmit={handleAddCard} style={{ marginBottom: '2rem', background: '#f0f4f8', padding: '1rem', borderRadius: '8px' }}>
            <h3 style={{ marginTop: 0, marginBottom: '10px', fontSize: '1.1rem' }}>Добавить карточку</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input 
                type="text" 
                placeholder="Вопрос" 
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
              <input 
                type="text" 
                placeholder="Ответ" 
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
              <button type="submit" style={{ alignSelf: 'flex-start' }}>Добавить</button>
            </div>
          </form>
          
          <h2>Список карточек</h2>
          
          {cards.length === 0 ? (
            <p className="empty-state">Карточек пока нет...</p>
          ) : (
            <div className="card-list">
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
