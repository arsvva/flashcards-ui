import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('показывает поле ввода, если сервер не подключен', () => {
    render(<App />);
    // Ищем текст, который появляется при отсутствии сохраненного URL
    expect(screen.getByText(/Введите адрес сервера/i)).toBeInTheDocument();
  });
});
