import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react';
import { usersRepository } from './api/UsersRepository.ts';
import { productsRepository } from './api/ProductsRepository.ts';


// USERS

// usersRepository.createUser(
//     {name: "kakashi", email: "kakashi@konoha.com", password: "kakashi", role: "manager", cart: []}
// );
// usersRepository.createUser(
//     {name: "naruto", email: "naruto@konoha.com", password: "naruto", role: "client", cart: []}
// );
// usersRepository.createUser(
//     {name: "sasuke", email: "sasuke@konoha.com", password: "sasuke", role: "client", cart: []}
// );
// usersRepository.createUser(
//     {name: "sakura", email: "sakura@konoha.com", password: "sakura", role: "client", cart: []}
// );


// PRODUCTS


// productsRepository.createProduct(
//     {name: "Pantalon", brand: "zara", price: 12.99, quantityAvailable: 2}
// );
// productsRepository.createProduct(
//     {name: "Chamise", brand: "zara", price: 8.99, quantityAvailable: 5}
// );
// productsRepository.createProduct(
//     {name: "T-shirt", brand: "zara", price: 4.99, quantityAvailable: 10}
// );



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
