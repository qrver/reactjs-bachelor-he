import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PlaylistInfoPage } from './PlaylistInfoPage';
import '@testing-library/jest-dom';

// Мокаем данные плейлистов
jest.mock('../../data', () => ({
    PLAYLISTS: [
        { id: 0, name: 'Тестовый плейлист', genre: 'Рок', songs: ['Песня 1', 'Песня 2'] },
    ],
}));

// Тест для проверки отображения компонента PlaylistInfoPage с корректным плейлистом
test('отображает компонент PlaylistInfoPage с корректным плейлистом', () => {
    // Рендерим компонент PlaylistInfoPage с использованием MemoryRouter для эмуляции маршрутизации
    render(
        <MemoryRouter initialEntries={['/playlists/0']}>
            <Routes>
                <Route path="/playlists/:playlistId" element={<PlaylistInfoPage />} />
            </Routes>
        </MemoryRouter>
    );

    // Проверяем наличие ожидаемых элементов на странице
    expect(screen.getByText(/PlaylistInfoPage/i)).toBeInTheDocument();
    expect(screen.getByText(/Тестовый плейлист/i)).toBeInTheDocument();
    expect(screen.getByText(/Рок/i)).toBeInTheDocument();
});

// Тест для проверки отображения сообщения об ошибке при некорректном ID плейлиста
test('отображает сообщение об ошибке для некорректного плейлиста', () => {
    // Рендерим компонент PlaylistInfoPage с несуществующим ID плейлиста
    render(
        <MemoryRouter initialEntries={['/playlists/999']}>
            <Routes>
                <Route path="/playlists/:playlistId" element={<PlaylistInfoPage />} />
            </Routes>
        </MemoryRouter>
    );

    // Проверяем наличие сообщения об ошибке
    expect(screen.getByText(/Плейлиста с таким playlistId нет/i)).toBeInTheDocument();
});