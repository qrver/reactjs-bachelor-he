import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { UserInfoPage } from './UserInfoPage';
import '@testing-library/jest-dom';

// Мокаем данные пользователей
jest.mock('../../data', () => ({
    USERS: [
        { id: 0, fullName: 'Иван Иванов', jobTitle: 'Разработчик', email: 'ivan@example.com', avatar: 'avatar.jpg', bio: 'Тестовая биография' },
    ],
}));

// Тест для проверки отображения компонента UserInfoPage с корректным пользователем
test('отображает компонент UserInfoPage с корректным пользователем', () => {
    // Рендерим компонент UserInfoPage с использованием MemoryRouter для эмуляции маршрутизации
    render(
        <MemoryRouter initialEntries={['/users/0']}>
            <Routes>
                <Route path="/users/:userId" element={<UserInfoPage />} />
            </Routes>
        </MemoryRouter>
    );

    // Проверяем наличие ожидаемых элементов на странице
    expect(screen.getByText(/UserInfoPage/i)).toBeInTheDocument();
    expect(screen.getByText(/Иван Иванов/i)).toBeInTheDocument();
    expect(screen.getByText(/Разработчик/i)).toBeInTheDocument();
});

// Тест для проверки отображения сообщения об ошибке при некорректном ID пользователя
test('отображает сообщение об ошибке для некорректного пользователя', () => {
    // Рендерим компонент UserInfoPage с несуществующим ID пользователя
    render(
        <MemoryRouter initialEntries={['/users/999']}>
            <Routes>
                <Route path="/users/:userId" element={<UserInfoPage />} />
            </Routes>
        </MemoryRouter>
    );

    // Проверяем наличие сообщения об ошибке
    expect(screen.getByText(/Пользователя с таким userId нет/i)).toBeInTheDocument();
});