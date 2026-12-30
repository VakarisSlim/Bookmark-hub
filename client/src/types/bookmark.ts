export interface Status {
  id: number;
  name: string;
  categoryId: number;
}

export interface Tag {
  id: number;
  name: string;
  categoryId: number;
}

export interface CustomField {
  id: number;
  name: string;
  type: string;
  categoryId: number;
}

export interface Category {
  id: number;
  name: string;
  statuses?: Status[];
  tags?: Tag[];
  customFields?: CustomField[];
}

export interface BookmarkItem {
  id: number;
  createdAt: string;
  updatedAt: string;
  title: string;
  url?: string | null;
  description?: string | null;
  imageUrl?: string | null;

  categoryId: number;
  statusId?: number | null;
  tagIds?: number[];

  customFields?: Record<string, string | number | boolean> | null;
}
