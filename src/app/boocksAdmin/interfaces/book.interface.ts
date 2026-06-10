export interface Book {
  id: number;
  title: string;
  pages: number;
  authors: Author[];
  category: Category;
}

export interface Category {
  id: number;
  name: string;
}

export interface Author {
  id?: number;
  name: string;
}
