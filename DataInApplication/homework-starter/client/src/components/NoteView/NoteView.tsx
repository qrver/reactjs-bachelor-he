import "./NoteView.css";

interface Note {
  createdAt: number,
}

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp);
  return date.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const NoteView = ({ item }) => {

  return (
    <div className="note-view">
      <div className="note-view__head">
        <p className="note-view__datetime">{formatDate(item.createdAt)}</p>
        <p className="note-view__title">{item.title}</p>
      </div>

      <p className="note-view__text">
        {item.text}
      </p>
    </div>
  );
};
