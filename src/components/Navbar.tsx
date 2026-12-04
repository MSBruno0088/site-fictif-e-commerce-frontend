
import './Navbar.css';
import { Dropdown } from './Dropdown';
import { Link } from 'react-router-dom';
import { usersController } from '../backend/controllers/UsersController';

interface NavbarProps {
  currentUserId: number,
}


export function Navbar({currentUserId }: NavbarProps) {
  
  const currentUser = usersController.getUserById(currentUserId);
  
  let isValidUser = false;
  if (currentUser.id !== 0) {
    isValidUser = true;
  }

  let userName = currentUser.name;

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

          <span>

          {isValidUser && userName}
          </span>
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
