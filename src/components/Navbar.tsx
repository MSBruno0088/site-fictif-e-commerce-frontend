
import './Navbar.css';
import { Dropdown } from './Dropdown';
import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  
}


export function Navbar(_props: NavbarProps) {
  const navigate = useNavigate();


  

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
            {/* {isValidUser && userName} */}
          </span>

          <button className="btn btn-primary" onClick={()=>{
              // if (currentUser.type === "") {
              //   navigate("/login");
              // }
              // else if (currentUser.type === "client") {
              //   navigate("/")
              // }
              // else if (currentUser.type ===  "manager") {
              //   navigate("/login");
              // }
              navigate("/login")
          }}>
              Login
          </button>
          
          <Link to="/panier">
            <button className="btn btn-primary" onClick={()=>{}}>Mon panier</button>
          </Link>
      </div>
      
    </header>
  );
}
