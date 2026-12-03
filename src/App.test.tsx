/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('показывает поле ввода, если сервер не подключен', () => {
    render(<App />);
    expect(screen.getByText(/Введите адрес сервера/i)).toBeInTheDocument();
  });
});
