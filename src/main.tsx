import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import BooksProvider from "./context/BookContext.tsx";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BooksProvider>
      <App />
    </BooksProvider>
  </StrictMode>
);
