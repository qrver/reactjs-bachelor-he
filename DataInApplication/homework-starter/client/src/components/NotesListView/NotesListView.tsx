import "./NotesListView.css";
import { NoteView } from "../NoteView";
import { useEffect, useState } from "react";

interface Notes {
  list: []
}

interface NoteItem {
  id: string,
  createdAt: string,
  userId: string,
  text: string,
  title: string,
}

export const NotesListView = () => {
  const [notes, setNotes] = useState<Notes | null>(null);

  useEffect(() => {
    const fetchNotesData = async () => {
      try {
        const response = await fetch('/api/notes', {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: 'include',
        });


        if (response.ok) {
          const data: Notes = await response.json();
          setNotes(data);
        } else {
          console.error('Ошибка при получении данных о заметках');
        }
      } catch (error) {
        console.error('Ошибка при запросе данных о заметках:', error);
      }
    };

    fetchNotesData();
  }, []);

  if (!notes) {
    return <div>Loading...</div>;
  }

  return (
    <ul className="note-list-view">
      {notes['list'].map((item: NoteItem) => {
        return (
          <li key={item.id} style={{ width: "100dvh" }}>
            <NoteView item={item} />
          </li>
        )
      })}
    </ul>
  );
};
