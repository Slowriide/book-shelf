import { AddBookCard } from "@/components/custom/AddBookCard";
import { BookList } from "@/components/custom/BookList";

export const HomePage = () => {
  return (
    <div className="flex gap-4 mx-4">
      <BookList />
      <AddBookCard />
    </div>
  );
};
