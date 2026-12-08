interface SearchBarProps {
  query: string; // The current search query
  onSearchChange: (value: string) => void; //Takes a piece of text and returns nothing
}

export function SearchBar({ query, onSearchChange }: SearchBarProps) {
  return (
    <div className="flex items-start justify-center shadow-lg">
      <input
        type="text"
        value={query}
        onChange={(e) => onSearchChange(e.target.value)}
        //if enter key was pressed, blur the input field to remove focus
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.currentTarget.blur();
          }
        }}
        placeholder="Search..."
        className="bg-slate-800 text-white placeholder-slate-400 px-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-blue-500"
      />
    </div>
  );
}
