import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import type { Book } from "@/interfaces/book";
import { BookForm } from "./BookForm";
import type { BookFormData } from "@/interfaces/BookFormSchema";
import { useBookStore } from "@/store/useBookStore";
import { toast } from "sonner";

interface AddBookDialogProps {
  trigger: React.ReactElement;
  existingBook?: Book;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const AddBookDialog = ({
  trigger,
  existingBook,
  isOpen: controlledOpen,
  onOpenChange: controlledOnOpenChange,
}: AddBookDialogProps) => {
  const [internalOpen, setInternalOpen] = useState(false);

  // Usar estado controlado si existe, sino usar estado interno
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setIsOpen = controlledOnOpenChange || setInternalOpen;

  const addBook = useBookStore((state) => state.addBook);
  const updateBook = useBookStore((state) => state.updateBook);

  const handleSubmit = (data: BookFormData) => {
    if (existingBook) {
      updateBook(existingBook.id, data);
      toast.success("Book Updated");
    } else {
      addBook(data);
      toast.success("Book Created");
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="font-bold text-md">
            {existingBook ? "Edit your book" : "Add your favorites books"}
          </DialogTitle>
          <DialogDescription color="sr-only">
            {existingBook ? "Edit book details" : "Enter book details"}
          </DialogDescription>
        </DialogHeader>
        <BookForm
          onSubmit={handleSubmit}
          onCancel={() => setIsOpen(false)}
          book={existingBook || undefined}
        />
      </DialogContent>
    </Dialog>
  );
};
