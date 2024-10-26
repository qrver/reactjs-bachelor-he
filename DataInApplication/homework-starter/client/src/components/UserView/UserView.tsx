import { useEffect, useState } from 'react';
import "./UserView.css";
import { LogoutButton } from '../LogoutButton';
import { NoteForm } from '../NoteForm';
import { NotesListView } from '../NotesListView';

interface User {
  id: string;
  email: string;
  username: string;
}

export const UserView = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch('/api/users/me', {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: 'include',
        });


        if (response.ok) {
          const data: User = await response.json();
          setUser(data);
        } else {
          console.error('Ошибка при получении данных о пользователе');
        }
      } catch (error) {
        console.error('Ошибка при запросе данных о пользователе:', error);
      }
    };

    fetchUserData();
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="header-b">
      <div className="user-view">
        <div className="user-view__logo">
          {user.username.slice(0, 1).toUpperCase()}
        </div>
        <span className="user-view__name">{user.username}</span>
      </div>
      <div className="notes">
        <div>
          <NoteForm />
        </div>
        <div>
          <NotesListView />
        </div>
      </div>
      <div className="user-view">
        <LogoutButton />
      </div>
    </div>
  );
};
