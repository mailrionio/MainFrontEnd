import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./config/queryClient.config";
import { ThemeProvider } from "./context/ThemeProvider";
import ErrorBoundary from "./components/ErrorBoundary";
import { RootProvider } from "./context/RootProvider";
import { BrowserRouter } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import ReactDOM from "react-dom/client";
import { Toaster } from "sonner";
import React from "react";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <RootProvider>
            <Toaster position="top-center" richColors />
            <ThemeProvider>
              <App />
            </ThemeProvider>
          </RootProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
