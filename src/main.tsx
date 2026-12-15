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
//     {name: "Jean", brand: "zara", price: 19.99, quantityAvailable: 8}
// );

// productsRepository.createProduct(
//     {name: "Pull", brand: "zara", price: 24.99, quantityAvailable: 5}
// );

// productsRepository.createProduct(
//     {name: "Veste", brand: "zara", price: 39.99, quantityAvailable: 3}
// );

// productsRepository.createProduct(
//     {name: "Robe", brand: "zara", price: 29.99, quantityAvailable: 6}
// );

// productsRepository.createProduct(
//     {name: "Chemise", brand: "zara", price: 17.99, quantityAvailable: 4}
// );

// productsRepository.createProduct(
//     {name: "Short", brand: "zara", price: 14.99, quantityAvailable: 7}
// );

// productsRepository.createProduct(
//     {name: "Sweat", brand: "zara", price: 22.99, quantityAvailable: 5}
// );

// productsRepository.createProduct(
//     {name: "Manteau", brand: "zara", price: 59.99, quantityAvailable: 2}
// );

// productsRepository.createProduct(
//     {name: "Jupe", brand: "zara", price: 21.99, quantityAvailable: 6}
// );

// productsRepository.createProduct(
//     {name: "Débardeur", brand: "zara", price: 6.99, quantityAvailable: 12}
// );

// productsRepository.createProduct(
//     {name: "Hoodie", brand: "Nike", price: 34.99, quantityAvailable: 4}
// );

// productsRepository.createProduct(
//     {name: "Jogging", brand: "Adidas", price: 39.99, quantityAvailable: 6}
// );

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
