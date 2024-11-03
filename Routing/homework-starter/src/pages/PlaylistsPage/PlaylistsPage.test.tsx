import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PlaylistsPage } from './PlaylistsPage';
import '@testing-library/jest-dom';

// Мокаем данные плейлистов
jest.mock('../../data', () => ({
    PLAYLISTS: [
        { id: 0, name: 'Рок плейлист', genre: 'Рок' },
        { id: 1, name: 'Поп плейлист', genre: 'Поп' },
    ],
}));

// Тест для проверки корректного отображения компонента PlaylistsPage
test('отображает компонент PlaylistsPage', () => {
    // Рендерим компонент PlaylistsPage
    render(
        <MemoryRouter>
            <PlaylistsPage />
        </MemoryRouter>
    );

    // Проверяем наличие ожидаемых элементов на странице
    expect(screen.getByText(/Playlists/i)).toBeInTheDocument();
    expect(screen.getByText(/Рок плейлист/i)).toBeInTheDocument();
    expect(screen.getByText(/Поп плейлист/i)).toBeInTheDocument();
});

// Тест для проверки фильтрации плейлистов по названию
test('фильтрует плейлисты по названию', () => {
    // Рендерим компонент PlaylistsPage
    render(
        <MemoryRouter>
            <PlaylistsPage />
        </MemoryRouter>
    );

    // Находим поле ввода для поиска по названию
    const nameInput = screen.getByPlaceholderText('Search by name');

    // Имитируем ввод текста "рок" в поле поиска
    fireEvent.change(nameInput, { target: { value: 'рок' } });

    // Проверяем, что отображается только "Рок плейлист"
    expect(screen.getByText(/Рок плейлист/i)).toBeInTheDocument();
    expect(screen.queryByText(/Поп плейлист/i)).not.toBeInTheDocument();
});