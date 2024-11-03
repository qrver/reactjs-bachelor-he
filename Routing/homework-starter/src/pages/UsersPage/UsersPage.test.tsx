import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { UsersPage } from './UsersPage';
import '@testing-library/jest-dom';

// Мокаем данные пользователей
jest.mock('../../data', () => ({
    USERS: [
        { id: 0, fullName: 'Иван Иванов' },
        { id: 1, fullName: 'Мария Петрова' },
    ],
}));

// Тест для проверки корректного отображения компонента UsersPage
test('отображает компонент UsersPage', () => {
    // Рендерим компонент UsersPage
    render(
        <MemoryRouter>
            <UsersPage />
        </MemoryRouter>
    );

    // Проверяем наличие ожидаемых элементов на странице
    expect(screen.getByText(/Users/i)).toBeInTheDocument();
    expect(screen.getByText(/Иван Иванов/i)).toBeInTheDocument();
    expect(screen.getByText(/Мария Петрова/i)).toBeInTheDocument();
});

// Тест для проверки фильтрации пользователей по имени
test('фильтрует пользователей по имени', () => {
    // Рендерим компонент UsersPage
    render(
        <MemoryRouter>
            <UsersPage />
        </MemoryRouter>
    );

    // Находим поле ввода для поиска пользователей
    const searchInput = screen.getByPlaceholderText('Search users');

    // Имитируем ввод текста "иван" в поле поиска
    fireEvent.change(searchInput, { target: { value: 'иван' } });

    // Проверяем, что отображается только "Иван Иванов"
    expect(screen.getByText(/Иван Иванов/i)).toBeInTheDocument();
    expect(screen.queryByText(/Мария Петрова/i)).not.toBeInTheDocument();
});