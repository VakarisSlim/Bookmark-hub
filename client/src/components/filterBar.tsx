import type { Category, Status, Tag } from "../types/bookmark";

interface FilterBarProps {
  categories: Category[];
  statuses: Status[];
  tags: Tag[];
  selectedCategoryId: string;
  selectedStatusId: string;
  selectedTagId: string;
  customSortKeys: string[];
  sortField: string;
  sortDirection: "asc" | "desc";
  onCategoryChange: (id: string) => void;
  onStatusChange: (id: string) => void;
  onTagChange: (id: string) => void;
  onSortFieldChange: (field: string) => void;
  onSortDirectionChange: (dir: "asc" | "desc") => void;
}

export function FilterBar({
  categories,
  statuses,
  tags,
  selectedCategoryId,
  selectedStatusId,
  selectedTagId,
  sortField,
  sortDirection,
  customSortKeys,
  onCategoryChange,
  onStatusChange,
  onTagChange,
  onSortFieldChange,
  onSortDirectionChange,
}: FilterBarProps) {
  const categoryStatuses = statuses.filter(
    (s) => String(s.categoryId) === selectedCategoryId,
  );
  const categoryTags = tags.filter(
    (t) => String(t.categoryId) === selectedCategoryId,
  );

  return (
    <div className="flex flex-wrap gap-3 mt-4">
      <select
        value={sortField}
        onChange={(e) => onSortFieldChange(e.target.value)}
        className="bg-slate-800 text-white border border-slate-700 rounded-lg px-3 py-2"
      >
        <option value="createdAt">Date</option>
        <option value="title">Title</option>
        {customSortKeys.map((key) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>
      <select
        value={sortDirection}
        onChange={(e) =>
          onSortDirectionChange(e.target.value as "asc" | "desc")
        }
        className="bg-slate-800 text-white border border-slate-700 rounded-lg px-3 py-2"
      >
        <option value="desc">Newest / High</option>
        <option value="asc">Oldest / Low</option>
      </select>
      <select
        value={selectedCategoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {selectedCategoryId && (
        <>
          <select
            value={selectedStatusId}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="">All Statuses</option>
            {categoryStatuses.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select
            value={selectedTagId}
            onChange={(e) => onTagChange(e.target.value)}
          >
            <option value="">All Tags</option>
            {categoryTags.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </>
      )}
    </div>
  );
}
