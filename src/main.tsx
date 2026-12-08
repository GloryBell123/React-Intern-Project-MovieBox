import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import { Provider } from 'react-redux';
import { store } from './store/index.ts';
import MainLayout from './components/MainLayout/MainLayout.tsx'; 
import HomeView from './pages/Home/HomeView.tsx';

const queryClient = new QueryClient();

const router = createBrowserRouter([
{
    path: "/",                            // Parent
    element: <MainLayout />,
    children: [ {
        path: "/",                        // Default Page
        element: <HomeView />,
      },
    ] }
]);

createRoot(document.getElementById('root')!).render(

    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />,
      </QueryClientProvider>
    </Provider>,
)
