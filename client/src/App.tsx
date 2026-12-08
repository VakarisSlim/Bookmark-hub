import { useState } from "react";
import { SideBar } from "./components/sideBar";
import { SearchBar } from "./components/searchBar";
import {
  mockCategories,
  mockStatuses,
  mockTags,
  mockBookmarkItems,
} from "./data/mockData";
import { BookmarkCard } from "./components/bookmarkCard";
import { FilterBar } from "./components/filterBar";
import type { BookmarkItem } from "./types/bookmark";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedStatusId, setSelectedStatusId] = useState("");
  const [selectedTagId, setSelectedTagId] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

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
      ? mockBookmarkItems
      : mockBookmarkItems.filter(
          (item) => item.categoryID === selectedCategoryId,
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
  const filteredItems = mockBookmarkItems
    .filter((item) => {
      const matchesSearch =
        searchQuery.trim() === "" || item.title.includes(searchQuery.trim());

      const matchesCategory =
        selectedCategoryId === "" || item.categoryID === selectedCategoryId;

      const matchesStatus =
        selectedStatusId === "" || item.statusID === selectedStatusId;

      const matchesTag =
        selectedTagId === "" || (item.tagIDs?.includes(selectedTagId) ?? false);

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
          categories={mockCategories}
          statuses={mockStatuses}
          tags={mockTags}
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
