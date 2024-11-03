import { ChangeEvent } from "react";
import { USERS } from "../../data";
import "./UsersPage.css";
import { Link, useSearchParams } from "react-router-dom";

export function UsersPage() {
	const [searchParam, setSearchParams] = useSearchParams();

	const handleSearchName = (event: ChangeEvent<HTMLInputElement>): void => {
		const { value } = event.target;
		setSearchParams({ searchName: value.toLowerCase() });
	};

	const searchName = searchParam.get("searchName") || "";

	const filteredUsers = USERS.filter(({ fullName }) =>
		fullName.toLowerCase().includes(searchName)
	);

	return (
		<div className="usersPage">
			<h2>Users</h2>

			<div className="searchInput">
				<input
					type="text"
					value={searchName}
					onChange={handleSearchName}
					placeholder="Search users"
				/>
			</div>

			<div className="users">
				{filteredUsers.map(({ id, fullName }) => (
					<Link to={`/users/${id}`} key={id} className="userLink">
						{fullName}
					</Link>
				))}
			</div>
		</div>
	);
}