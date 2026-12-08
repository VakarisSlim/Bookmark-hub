import type { BookmarkItem } from "../types/bookmark";

interface BookmarkCardProps {
  item: BookmarkItem;
}
/** Displays a single bookmark card with its title, description, and link. */
export function BookmarkCard({ item }: BookmarkCardProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 text-white">
      <h3 className="text-lg font-semibold">{item.title}</h3>

      {item.description && <p className="text-sm mt-2">{item.description}</p>}

      {item.url && (
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-500 hover:underline mt-2 inline-block"
        >
          Visit Site
        </a>
      )}
    </div>
  );
}
