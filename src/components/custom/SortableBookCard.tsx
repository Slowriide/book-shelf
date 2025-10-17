import type { Book } from "@/interfaces/book";
import { useSortable } from "@dnd-kit/sortable";
import { BookCard } from "./BookCard";
import { CSS as DndCSS } from "@dnd-kit/utilities";

interface SortableBookCardInterface {
  book: Book;
}

export const SortableBookCard = ({ book }: SortableBookCardInterface) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: book.id });

  const style = {
    transform: DndCSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <BookCard
        book={{
          ...book,
        }}
      />
    </div>
  );
};
