import { RouterProvider } from "react-router";
import { appRouter } from "./router/app.router";
import { Toaster } from "sonner";
export const BookShelf = () => {
  return (
    <>
      <Toaster richColors position="bottom-right" />
      <RouterProvider router={appRouter} />
    </>
  );
};
