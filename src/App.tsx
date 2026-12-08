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

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    try {
      const response = await fetch(`${serverUrl}/cards`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: Date.now(),
          question: newQuestion,
          answer: newAnswer
        })
      });

      if (response.ok) {
        setNewQuestion('');
        setNewAnswer('');
        void fetchCards(serverUrl);
      } else {
        alert('Ошибка при добавлении карточки');
      }
    } catch {
      alert('Не удалось связаться с сервером');
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <header className="app-header">
          <h1>Мои карточки</h1>
          <p className="subtitle">Лабораторная работа №7</p>
        </header>
        
        {!serverUrl ? (
          <div className="connect-section">
            <h2>Подключение к серверу</h2>
            <p>Введите адрес API из ЛР6, чтобы начать работу.</p>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="http://127.0.0.1:8000" 
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
              />
              <button className="btn-primary" onClick={saveUrl}>Подключиться</button>
            </div>
          </div>
        ) : (
          <div className="main-content">
            <div className="status-bar">
              <span className="status-badge">Online</span>
              <span className="server-url">{serverUrl}</span>
              <button className="btn-text" onClick={resetServer}>Сменить сервер</button>
            </div>
            
            {error && <div className="error-alert">{error}</div>}

            <div className="add-card-section">
              <h3>Добавить новую карточку</h3>
              <form onSubmit={handleAddCard} className="add-form">
                <input 
                  type="text" 
                  placeholder="Вопрос (например, Столица Франции?)" 
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  className="form-input"
                />
                <input 
                  type="text" 
                  placeholder="Ответ (например, Париж)" 
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  className="form-input"
                />
                <button type="submit" className="btn-primary">Создать карточку</button>
              </form>
            </div>
            
            <div className="cards-section">
              <h3>Список карточек ({cards.length})</h3>
              {cards.length === 0 ? (
                <div className="empty-state">
                  <p>У вас пока нет карточек.</p>
                  <span>Создайте первую карточку с помощью формы выше!</span>
                </div>
              ) : (
                <div className="cards-grid">
                  {cards.map((card) => (
                    <div key={card.id} className="flashcard">
                      <div className="flashcard-question">{card.question}</div>
                      <div className="flashcard-divider"></div>
                      <div className="flashcard-answer">{card.answer}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
