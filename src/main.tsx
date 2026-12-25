import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import { Provider } from "react-redux";
import { store, persistor } from "./store/index.ts";
import { PersistGate } from "redux-persist/integration/react";
import MainLayout from "./components/MainLayout/MainLayout.tsx";
import HomeView from "./pages/Home/HomeView.tsx";
import MyListView from "./pages/MyList/MyListView.tsx";
import { AddMovieView } from "./pages/AddMovie/AddMovieView.tsx";
import { EditMovieView } from "./pages/EditMovie/EditMovieView.tsx";
import FailLoading from "./components/FailLoading/FailLoading.tsx";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/", // Parent
    element: <MainLayout />,
    children: [
      {
        path: "/", // Default Page
        element: <HomeView />,
      },
      {
        path: "/MyList", // Default Page
        element: <MyListView />,
      },
      {
        path: "/addMovie",
        element: <AddMovieView />,
      },
      {
        path: "/edit-movie/:id",
        element: <EditMovieView />,
      },
      {
        path: "/*",
        element: <FailLoading />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </PersistGate>
  </Provider>,
);
