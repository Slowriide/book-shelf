import type { Category } from "./Category";

export type Book = {
  id: string;
  title: string;
  description: string;
  category: Category;
  author: string;
  image: string;
};
