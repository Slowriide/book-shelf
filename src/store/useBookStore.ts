import type { Book } from "@/interfaces/book";
import type { BookFormData } from "@/interfaces/BookFormSchema";
import type { Category } from "@/interfaces/Category";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface BookStore {
  books: Book[];

  //CRUD OPERATIONS
  addBook: (data: BookFormData) => void;
  removeBook: (id: string) => void;
  updateBook: (id: string, data: BookFormData) => void;
  getBookById: (id: string) => Book | undefined;

  //Analytics
  getHowManyBooks: () => number;
  getBookByCategory: (category: Category) => Book[] | undefined;

  //Utility
  clearAllBooks: () => void;
  reorderBooks: (newBooks: Book[]) => void;
}

export const useBookStore = create<BookStore>()(
  persist(
    (set, get) => ({
      books: [],

      //CREATE
      addBook: (data: BookFormData) => {
        const newBook: Book = {
          id: crypto.randomUUID(),
          title: data.title,
          description: data.description,
          category: data.category,
          author: data.author,
          image: data.image,
        };
        set((state) => ({
          books: [newBook, ...state.books],
        }));
      },

      //REMOVE
      removeBook: (id: string) => {
        set((state) => ({
          books: state.books.filter((book) => book.id !== id),
        }));
      },

      //UPDATE
      updateBook: (id: string, data: BookFormData) => {
        set((state) => ({
          books: state.books.map((book) =>
            book.id === id
              ? {
                  ...book,
                  title: data.title,
                  description: data.description,
                  category: data.category,
                  author: data.author,
                  image: data.image,
                }
              : book
          ),
        }));
      },

      //GET ONE
      getBookById: (id: string) => {
        return get().books.find((book) => book.id === id);
      },

      //BOOKS NUMBER
      getHowManyBooks: () => {
        return get().books.length;
      },

      //BOOKS BY CATEGORY
      getBookByCategory: (category: Category) => {
        const books = get().books;
        return books.filter((book) => book.category === category);
      },
      //Clear all
      clearAllBooks: () => {
        set({ books: [] });
      },

      //Reorder
      reorderBooks: (newBooks: Book[]) => set({ books: newBooks }),
    }),

    {
      name: "book-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        books: state.books.map((book) => ({
          ...book,
        })),
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.books = state.books.map((book) => ({
            ...book,
          }));
        }
      },
    }
  )
);
