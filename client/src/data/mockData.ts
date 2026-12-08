import type { Category, Status, Tag, BookmarkItem } from "../types/bookmark";

export const mockCategories: Category[] = [
  { id: "1", name: "Work" },
  { id: "2", name: "Personal" },
  { id: "3", name: "Hobby" },
];
export const mockStatuses: Status[] = [
  { id: "1", name: "To Read", categoryID: "1" },
  { id: "2", name: "In Progress", categoryID: "1" },
  { id: "3", name: "Completed", categoryID: "1" },
  { id: "4", name: "In Progress", categoryID: "2" },
];
export const mockTags: Tag[] = [
  { id: "1", name: "Important", categoryID: "1" },
  { id: "2", name: "Urgent", categoryID: "1" },
  { id: "3", name: "Reference", categoryID: "2" },
];
export const mockBookmarkItems: BookmarkItem[] = [
  {
    id: "1",
    createdAt: new Date().toISOString(),
    title: "TypeScript Documentation",
    url: "https://www.typescriptlang.org/docs/",
    description: "Official TypeScript documentation",
    categoryID: "1",
    statusID: "1",
    tagIDs: ["1", "2"],
    customFields: { rating: 9, notes: "Great guide" },
  },
  {
    id: "2",
    createdAt: new Date().toISOString(),
    title: "React Official Site",
    url: "https://reactjs.org/",
    description: "The official React website",
    categoryID: "2",
    statusID: "4",
    tagIDs: ["3"],
    customFields: { testing: 10 },
  },
];
