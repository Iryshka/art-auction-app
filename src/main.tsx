import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'; // ✅ react-router-dom
import '@/styles/globals.scss';
import About from '@/pages/About/About';
import Auction from '@/pages/Auction/Auction';
import Contact from '@/pages/Contact/Contact';
import App from './App';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '', element: <div>Home</div> },
      { path: 'about', element: <About /> },
      { path: 'auction', element: <Auction /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
]);

export default router;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
