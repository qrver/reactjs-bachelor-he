import { render, screen } from '@testing-library/react';
import { MainPage } from './MainPage';
import '@testing-library/jest-dom';

// Тест для проверки корректного отображения компонента MainPage
test('отображает компонент MainPage', () => {
    // Рендерим компонент MainPage
    render(<MainPage />);

    // Ищем элемент с текстом "MainPage" (без учета регистра)
    const headingElement = screen.getByText(/MainPage/i);

    // Проверяем, что найденный элемент присутствует в документе
    expect(headingElement).toBeInTheDocument();
});