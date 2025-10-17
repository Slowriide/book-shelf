import { createBrowserRouter } from "react-router";
import { MainLayout } from "../layots/MainLayout";
import { HomePage } from "../main/pages/HomePage";
import { DiscoverBooks } from "@/main/pages/DiscoverBooks";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      {
        index: true,
        element: <HomePage />,
      },
      { path: "/discover", element: <DiscoverBooks /> },
    ],
  },
]);
