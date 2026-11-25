/*
  Author : Mudey Formation
  Website : https://mudey.fr/
  App Name : E-commerce with React.Js
  Created At : 23/11/2026 10:33:40
*/
import type { FC } from 'react';
import './Navbar.css';
import { Dropdown } from '../Dropdown';

interface NavbarProps {
 
}


const Navbar : FC<NavbarProps> = () =>{


  return (
    <header className='shadow-lg' id="navbar">
      <h1>ÉLÉGANCE MODE</h1>
      
      <div className="navbar-butons-container">
        
          <Dropdown name='Menu' id="nav-btn-menu" elements= {[
            <div>Accueil</div>,
            <div>Catégories</div>,
            <div>Mon Panier</div>
          ]}/>

          <button className="btn btn-primary" onClick={()=>{}}>Profil</button>
          <button className="btn btn-primary" onClick={()=>{}}>Panier</button>
      </div>
      
    </header>
  );
}

export default Navbar;