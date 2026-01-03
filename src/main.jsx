import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { CartProvider } from './Context/CartContext.jsx';
import { SidebarProvider } from './Context/SidebarContext.jsx';
import { LoaderProvider } from './Context/LoaderContext.jsx';
import { HasFetchedProvider } from './Context/HasFetchedContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <SidebarProvider>
        <LoaderProvider>
          <HasFetchedProvider>
            <App />
          </HasFetchedProvider>
        </LoaderProvider>
      </SidebarProvider>
    </CartProvider>
  </StrictMode>
)
