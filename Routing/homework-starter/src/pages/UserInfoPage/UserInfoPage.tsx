import { Link, useParams } from "react-router-dom";
import { USERS } from "../../data";
import "./UserInfoPage.css";

export function UserInfoPage() {
	const { userId } = useParams();
	const user = USERS[Number(userId)];

	if (!user) {
		return (
			<div className="userInfoPage">
				<h2>UserInfoPage</h2>
				<div className="noUser">
					<p>Пользователя с таким userId нет</p>
				</div>
			</div>
		);
	}

	return (
		<div className="userInfoPage">
			<h2>UserInfoPage</h2>
			<div className="userDetails">
				<p>{user.jobTitle}</p>
				<p>{user.email}</p>
				<img src={user.avatar} alt={`${user.fullName}'s avatar`} width={200} height={200} />
				<p>{user.fullName}</p>
				<p>{user.bio}</p>
			</div>
			<hr />
			{user.playlist && (
				<div className="userPlaylist">
					<span>Playlist: </span>
					<Link to={`/playlists/${user.playlist.id}`} style={{ color: 'cornflowerblue' }}>
						{user.playlist.name}
					</Link>
				</div>
			)}
		</div>
	);
}
