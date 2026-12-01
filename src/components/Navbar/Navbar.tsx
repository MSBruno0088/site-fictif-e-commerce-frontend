/*
  Author : Mudey Formation
  Website : https://mudey.fr/
  App Name : E-commerce with React.Js
  Created At : 23/11/2026 10:33:40
*/
import type { FC } from 'react';
import './Navbar.css';
import { Dropdown } from '../Dropdown';
import { Link } from 'react-router-dom';

interface NavbarProps {
 
}


const Navbar : FC<NavbarProps> = () =>{


  return (
    <header className='shadow-lg' id="navbar">
      <h1>ÉLÉGANCE MODE</h1>
      
      <div className="navbar-butons-container">
        
          <Dropdown name='Menu' id="nav-btn-menu" elements= {[
            <Link to={"/"}>
              <div>Accueil</div>
            </Link>,
            <Link to={"/catalogue"}>
                <div>Catalogue</div>
            </Link>,
              
            <Link to={"/commande"}>
                <div>Commande</div>
            </Link>,

            <Link to={"/confirmation"}>
                <div>Confirmation</div>
            </Link>,
              
            <Link to={"/login"}>
                <div>Login</div>
            </Link>,
              
            <Link to={"/register"}>
                <div>Registrer</div>
            </Link>,
            
            <Link to={"/verification-code"}>
                <div>Code de verification</div>
            </Link>,
            
            <Link to={"/password-change"}>
                <div>Changer mot de passe</div>
            </Link>,
            
            <Link to={"/tests"}>
              <div>Tests</div>
            </Link>,
            
          ]}/>

          <Link to={"/login"}>
            <button className="btn btn-primary" onClick={()=>{}}>Profil</button>
          </Link>
          <Link to="/panier">
            <button className="btn btn-primary" onClick={()=>{}}>Panier</button>
          </Link>
      </div>
      
    </header>
  );
}

export default Navbar;