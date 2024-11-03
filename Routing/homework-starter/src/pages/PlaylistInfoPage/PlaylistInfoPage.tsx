import { Link, useParams } from "react-router-dom";
import { PLAYLISTS } from "../../data";
import "./PlaylistInfoPage.css";

export function PlaylistInfoPage() {
    const { playlistId } = useParams();
    const playlist = PLAYLISTS[Number(playlistId)];

    if (!playlist) {
        return (
            <div className="playlistInfoPage">
                <h2>PlaylistInfoPage</h2>
                <div className="error">
                    <p>Плейлиста с таким playlistId нет</p>
                </div>
            </div>
        );
    }

    return (
        <div className="playlistInfoPage">
            <h2>PlaylistInfoPage</h2>

            <div className="playlistDetails">
                <div className="playlistGenre">
                    <Link to={`/playlists?searchGenre=${playlist.genre.toLowerCase()}`} style={{ color: 'cornflowerblue' }}>
                        Жанр: <b>{playlist.genre}</b>
                    </Link>
                </div>
                <div className="playlistName" style={{ color: 'white' }}>
                    Название: <b>{playlist.name}</b>
                </div>
            </div>

            <hr />

            <div className="playlistSongs" style={{ color: 'white' }}>
                {playlist.songs.map((song, index) => (
                    <div key={index}> - {song}</div>
                ))}
            </div>
        </div>
    );
}
