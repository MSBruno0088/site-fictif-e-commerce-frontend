import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react';
import { usersApi } from './api/UsersApi.ts';
import { productsApi } from './api/ProductsApi.ts';


// USERS

// usersApi.createUser(
//     {name: "kakashi", email: "kakashi@konoha.com", password: "kakashi", role: "manager"}
// );
// usersApi.createUser(
//     {name: "naruto", email: "naruto@konoha.com", password: "naruto", role: "client"}
// );
// usersApi.createUser(
//     {name: "sasuke", email: "sasuke@konoha.com", password: "sasuke", role: "client"}
// );
// usersApi.createUser(
//     {name: "sakura", email: "sakura@konoha.com", password: "sakura", role: "client"}
// );


// PRODUCTS


// productsApi.createProduct(
//     {name: "Pantalon", brand: "zara", price: 12.99}
// );
// productsApi.createProduct(
//     {name: "Chamise", brand: "zara", price: 8.99}
// );
// productsApi.createProduct(
//     {name: "T-shirt", brand: "zara", price: 4.99}
// );


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
