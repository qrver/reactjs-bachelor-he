import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import "./app.css";
import { MainPage, UserInfoPage, UsersPage } from "./pages";
import { PlaylistsPage } from "./pages/PlaylistsPage";
import { PlaylistInfoPage } from "./pages/PlaylistInfoPage";

export function App() {
	return (
		<BrowserRouter>
			<div className="app-container">
				<header className="header">
					<h1>Music App</h1>
				</header>

				<div className="section">
					<nav className="navMenu">
						<Link to="/">Главная</Link>
						<Link to="/users">Пользователи</Link>
						<Link to="/playlists">Плейлисты</Link>
					</nav>

					<main className="content">
						<Routes>
							<Route path="/" element={<MainPage />} />
							<Route path="/users" element={<UsersPage />} />
							<Route path="/users/:userId" element={<UserInfoPage />} />
							<Route path="/playlists" element={<PlaylistsPage />} />
							<Route path="/playlists/:playlistId" element={<PlaylistInfoPage />} />
						</Routes>
					</main>
				</div>

				<footer className="footer">
					<a href="https://skillbox.ru/" target="_blank" rel="noopener noreferrer">Skillbox</a>
				</footer>
			</div>
		</BrowserRouter>
	);
}
