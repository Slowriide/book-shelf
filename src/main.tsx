import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BookShelf } from "./BookShelf";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BookShelf />
  </StrictMode>
);
