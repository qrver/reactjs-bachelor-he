import { ChangeEvent } from "react";
import { PLAYLISTS } from "../../data";
import "./PlaylistsPage.css";
import { Link, useSearchParams } from "react-router-dom";

export function PlaylistsPage() {
	const [searchParam, setSearchParams] = useSearchParams();

	const searchName = searchParam.get("searchName") || "";
	const searchGenre = searchParam.get("searchGenre") || "";

	const handleSearchName = (event: ChangeEvent<HTMLInputElement>): void => {
		const { value } = event.target;
		setSearchParams({ searchName: value.toLowerCase(), searchGenre });
	};

	const handleSearchGenre = (event: ChangeEvent<HTMLInputElement>): void => {
		const { value } = event.target;
		setSearchParams({ searchGenre: value.toLowerCase(), searchName });
	};

	const filteredPlaylists = PLAYLISTS.filter(({ name, genre }) =>
		[[name, searchName], [genre, searchGenre]]
			.filter(([_, searchValue]) => searchValue)
			.every(([itemValue, searchValue]) => itemValue.toLowerCase().includes(searchValue))
	).filter(playlist => playlist.genre !== 'Non Music');

	return (
		<div className="playlistsPage">
			<h2>Playlists</h2>

			<div className="searchInputs">
				<input
					type="text"
					value={searchName}
					onChange={handleSearchName}
					placeholder="Search by name"
				/>
				<input
					type="text"
					value={searchGenre}
					onChange={handleSearchGenre}
					placeholder="Search by genre"
				/>
			</div>

			<div className="playlists">
				{filteredPlaylists.map(({ id, name, genre }) => (
					<Link to={`/playlists/${id}`} key={id} className="playlistLink">
						<span className="playlistName">{name}</span>
						<span className="playlistGenre">{genre}</span>
					</Link>
				))}
			</div>
		</div>
	);
}