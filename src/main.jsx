import './index.css'
import { createRoot } from 'react-dom/client'
import ThemeProvider from './context/ThemeContext.jsx'
import CartProvider from './context/CartContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ThemeProvider>,
)
