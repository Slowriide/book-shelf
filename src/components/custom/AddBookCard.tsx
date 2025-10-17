import { Card } from "../ui/card";
import { CirclePlusIcon } from "lucide-react";
import { AddBookDialog } from "./AddBookDialog";

export const AddBookCard = () => {
  return (
    <AddBookDialog
      trigger={
        <Card className="group relative overflow-hidden aspect-[2/3] border-b-gray-400/50 text-gray-400/50 hover:text-primary/30 hover:border-primary/30 transition-all duration-300 shadow-none hover:shadow-accent hover:-translate-y-1 p-0  cursor-pointer justify-center">
          {/* Card */}
          <div className="w-50 relative">
            <CirclePlusIcon className="mx-auto h-20 w-20 stroke-1" />
          </div>
        </Card>
      }
    />
  );
};
