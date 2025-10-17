import type { Book } from "@/interfaces/book";
import { Card } from "../ui/card";
import { AddBookDialog } from "./AddBookDialog";
import { useRef, useState } from "react";
import { useBookStore } from "@/store/useBookStore";
import { Eye, MoveIcon, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [anchorPoint, setAnchorPoint] = useState({ x: 0, y: 0 });
  const pressTimer = useRef<number | null>(null);
  const isLongPress = useRef(false);
  const isDraggingRef = useRef(false);
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: book.id,
      disabled: showDropdown,
    });
  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const removeBook = useBookStore((state) => state.removeBook);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (showDropdown) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    isLongPress.current = false;
    isDraggingRef.current = false;

    setAnchorPoint({
      x: e.clientX,
      y: e.clientY,
    });

    pressTimer.current = window.setTimeout(() => {
      if (!isDraggingRef.current) {
        isLongPress.current = true;
        setShowDropdown(true);
      }
    }, 400);
  };

  const handlePointerMove = () => {
    isDraggingRef.current = true;

    if (pressTimer.current) {
      window.clearTimeout(pressTimer.current);
    }
  };

  const handlePointerUp = () => {
    if (pressTimer.current) {
      window.clearTimeout(pressTimer.current);
    }
    if (!isLongPress.current && !isDraggingRef.current && !showDropdown) {
      setOpenDialog(true);
    }
  };

  const handlePointerLeave = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (pressTimer.current) {
      window.clearTimeout(pressTimer.current);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (confirm(`¿Eliminar "${book.title}"?`)) {
      removeBook(book.id);
      setShowDropdown(false);
    }
  };

  return (
    <>
      <div
        className="relative"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
      >
        <Card className="group relative overflow-hidden border-b-gray-400/50 hover:border-primary/30 transition-all duration-300 shadow-none hover:shadow-accent hover:-translate-y-1 p-0 cursor-pointer select-none">
          <div className="w-50 relative">
            <div className="aspect-[2/3] overflow-hidden rounded-t-lg">
              <img
                src={book.image ?? "placeholder.png"}
                alt={book.title}
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
            <div className="p-3 space-y-1 justify-between">
              <h3 className="font-medium text-md leading-tight line-clamp-1">
                {book.title}
              </h3>
              <div className="flex items-center gap-2">
                <div className="h-px w-6 bg-stone-300"></div>
                <p className="font-sans text-sm text-stone-600 line-clamp-1 flex-1">
                  {book.author}
                </p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                {book.description}
              </p>
            </div>
          </div>

          {/* Drag Icon */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-stone-900/80 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
              <MoveIcon className="w-3 h-3" />
            </div>
          </div>
        </Card>
      </div>

      {/* Dropdown */}
      <DropdownMenu open={showDropdown} onOpenChange={setShowDropdown}>
        <DropdownMenuContent
          className="w-48"
          style={{
            position: "fixed",
            left: `${anchorPoint.x}px`,
            top: `${anchorPoint.y}px`,
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
        >
          <DropdownMenuItem
            onClick={() => {
              setShowDropdown(false);
              setOpenDialog(true);
            }}
          >
            <Eye className="w-4 h-4 mr-2" />
            Ver/Editar
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={handleDelete}
            className="text-red-600 focus:text-red-600"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Eliminar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AddBookDialog
        trigger={<div />}
        existingBook={book}
        isOpen={openDialog}
        onOpenChange={setOpenDialog}
      />
    </>
  );
};
