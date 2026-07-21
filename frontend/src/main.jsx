import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' 
import App from './App'
import './index.css'
// 1. Import the CartProvider from your context folder
import { CartProvider } from './context/CartContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Wrap the entire app routing with CartProvider */}
    <CartProvider>
      <BrowserRouter> 
        <App />
      </BrowserRouter>
    </CartProvider>
  </React.StrictMode>,
)