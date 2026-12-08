export interface Category {
  id: string;
  name: string;
}
export interface Status {
  id: string;
  name: string;
  categoryID: string;
}
export interface Tag {
  id: string;
  name: string;
  categoryID: string;
}
export interface BookmarkItem {
  id: string;
  createdAt: string;
  title: string;
  url?: string;
  description?: string;
  imageURL?: string;

  categoryID: string;
  statusID?: string;
  tagIDs?: string[];

  customFields?: Record<string, string | number | boolean>;
}
