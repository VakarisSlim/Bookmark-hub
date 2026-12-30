import { useEffect, useState } from "react";
import { SideBar } from "./components/sideBar";
import { SearchBar } from "./components/searchBar";
import { BookmarkCard } from "./components/bookmarkCard";
import { FilterBar } from "./components/filterBar";
import type { Category, BookmarkItem } from "./types/bookmark";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedStatusId, setSelectedStatusId] = useState("");
  const [selectedTagId, setSelectedTagId] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [categories, setCategories] = useState<Category[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);

  useEffect(() => {
    async function loadData() {
      const [catRes, bmRes] = await Promise.all([
        fetch("http://localhost:5000/api/categories"),
        fetch("http://localhost:5000/api/bookmarks"),
      ]);
      setCategories(await catRes.json());
      setBookmarks(await bmRes.json());
    }
    loadData();
  }, []);

  const statuses = categories.flatMap((c) => c.statuses ?? []);
  const tags = categories.flatMap((c) => c.tags ?? []);

  function handleCategoryChange(categoryId: string) {
    setSelectedCategoryId(categoryId);
    setSelectedStatusId("");
    setSelectedTagId("");
    setSortField("createdAt");
  }

  function getSortValue(item: BookmarkItem, field: string) {
    if (field === "createdAt") return new Date(item.createdAt).getTime();
    if (field === "title") return item.title;
    return item.customFields?.[field];
  }

  const itemsForSortKeys =
    selectedCategoryId === ""
      ? bookmarks
      : bookmarks.filter(
          (item) => String(item.categoryId) === selectedCategoryId,
        );
  const customSortKeys = Array.from(
    new Set(
      itemsForSortKeys.flatMap((item) => Object.keys(item.customFields ?? {})),
    ),
  );
  //gets search query from searchBar trims it incase of space. Return all items if search query is empty,
  //else filter items based on title. Filters items based on selected category, status, and tag.
  // If no category is selected, all categories are included. If no status is selected,
  // all statuses are included. If no tag is selected, all tags are included.
  const filteredItems = bookmarks
    .filter((item) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.title.toLowerCase().includes(searchQuery.trim().toLowerCase());

      const matchesCategory =
        selectedCategoryId === "" ||
        String(item.categoryId) === selectedCategoryId;

      const matchesStatus =
        selectedStatusId === "" ||
        String(item.statusId ?? "") === selectedStatusId;

      const matchesTag =
        selectedTagId === "" ||
        (item.tagIds?.map(String).includes(selectedTagId) ?? false);

      return matchesSearch && matchesCategory && matchesStatus && matchesTag;
    })
    .sort((a, b) => {
      const valA = getSortValue(a, sortField);
      const valB = getSortValue(b, sortField);
      if (valA === undefined && valB === undefined) return 0;
      if (valA === undefined) return 1;
      if (valB === undefined) return -1;
      const result =
        typeof valA === "number" && typeof valB === "number"
          ? valA - valB
          : String(valA).localeCompare(String(valB));
      return sortDirection === "asc" ? result : -result;
    });

  return (
    <div className="min-h-screen bg-slate-900 flex">
      <SideBar />
      <main className="flex-1 p-6">
        <SearchBar query={searchQuery} onSearchChange={setSearchQuery} />
        <FilterBar
          categories={categories}
          statuses={statuses}
          tags={tags}
          customSortKeys={customSortKeys}
          selectedCategoryId={selectedCategoryId}
          selectedStatusId={selectedStatusId}
          selectedTagId={selectedTagId}
          sortField={sortField}
          sortDirection={sortDirection}
          onCategoryChange={handleCategoryChange}
          onStatusChange={setSelectedStatusId}
          onTagChange={setSelectedTagId}
          onSortFieldChange={setSortField}
          onSortDirectionChange={setSortDirection}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {filteredItems.map((item) => (
            <BookmarkCard key={item.id} item={item} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
