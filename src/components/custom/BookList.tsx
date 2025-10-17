import { useBookStore } from "@/store/useBookStore";
import {
  DndContext,
  closestCenter,
  MouseSensor,
  useSensor,
  TouchSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableBookCard } from "./SortableBookCard";

export const BookList = () => {
  const books = useBookStore((state) => state.books);
  const reorderBooks = useBookStore((state) => state.reorderBooks);

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 8, // El usuario debe mover al menos 8px antes de iniciar el drag
    },
  });

  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 150, // Espera 150ms antes de permitir drag
      tolerance: 5, // Movimiento leve permitido antes de cancelar
    },
  });

  const sensors = useSensors(mouseSensor, touchSensor);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over?.id) {
      const oldIndex = books.findIndex((b) => b.id === active.id);
      const newIndex = books.findIndex((b) => b.id === over?.id);
      const newBooks = arrayMove(books, oldIndex, newIndex);
      reorderBooks(newBooks);
    }
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      sensors={sensors}
    >
      <SortableContext
        items={books.map((b) => b.id)}
        strategy={horizontalListSortingStrategy}
      >
        <div className="flex gap-4 mx-4">
          {books.map((book) => (
            <SortableBookCard key={book.id} book={book} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};
