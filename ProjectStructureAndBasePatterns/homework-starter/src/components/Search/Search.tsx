interface SearchProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Search: React.FC<SearchProps> = ({ value, onChange }) => (
  <input
    className="search-bar"
    placeholder="Search for restaurants"
    value={value}
    onChange={onChange}
  />
);