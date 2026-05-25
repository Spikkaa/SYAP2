import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import AppRouter from "./AppRouter";

import { CartProvider } from "./context/CartContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { CommentsProvider } from "./context/CommentsContext";
import { AuthProvider } from "./context/AuthContext";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <AuthProvider>
      <CommentsProvider>
        <CartProvider>
          <FavoritesProvider>
            <AppRouter />
          </FavoritesProvider>
        </CartProvider>
      </CommentsProvider>
    </AuthProvider>
  </React.StrictMode>
);
