
import './Navbar.css';
import { Dropdown } from './Dropdown';
import { Link, useNavigate } from 'react-router-dom';
import type { User } from '../api/entities/User';
import { Profile } from '../pages/Profile';

interface NavbarProps {
  currentUser: User | undefined,
  setCurrentUser: (user: User | undefined)=>void;
}


export function Navbar(_props: NavbarProps) {
  const navigate = useNavigate();


  let isValidUser: boolean = _props.currentUser !== undefined ? true : false;
  

  return (
    <header className='shadow-lg' id="navbar">
      <h1>ÉLÉGANCE MODE</h1>
      
      <div className="navbar-butons-container">
        
          <Dropdown name='Menu' id="nav-btn-menu" elements= {[
            <Link to={"/"}  className='navbar-menu-link'>
              <div>Accueil</div>
            </Link>,
            <Link to={"/catalogue"}  className='navbar-menu-link'>
                <div>Catalogue</div>
            </Link>,

            <Link to={"/login"}  className='navbar-menu-link'>
                <div>Login</div>
            </Link>,
              
            <Link to={"/register"} className='navbar-menu-link'>
                <div>S'inscrire</div>
            </Link>,

            
            // <Link to={"/confirmation"}>
            //     <div>Confirmation</div>
            // </Link>,
              
            // <Link to={"/commande"}>
            //     <div>Commande</div>
            // </Link>,
            
            
            // <Link to={"/verification-code"}>
            //     <div>Code de verification</div>
            // </Link>,
            
            // <Link to={"/password-change"}>
            //     <div>Changer mot de passe</div>
            // </Link>,
            
            
            // <Link to={"/db-management"}>
            //   <div>Data Management</div>
            // </Link>,

            // <Link to={"/tests"}>
            //   <div>Tests</div>
            // </Link>,
            
          ]}/>

          {/* <span> {isValidUser && _props.currentUser?.name} </span> */}
          
          {/* <span>{isValidUser && _props.currentUser?.role}</span> */}
          
          {
            isValidUser && _props.currentUser?.role === "manager" &&

            <div>
              <Link to={"/db-management"}>
                <button className='btn btn-outline-dark'> Database Management</button>
              </Link>
            </div>
          }

          {
            isValidUser && _props.currentUser?.role !== "none" ?

              <Dropdown className='btn btn-primary' autoclose='outside'
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
                // https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/substring
                name={_props.currentUser?.name.split(" ").at(0)?.substring(0, 10 )}
                onClick={()=>{}}
                elements={[
                  <div>
                      <Profile setCurrentUser={_props.setCurrentUser} currentUser={_props.currentUser}/>
                  </div>
                ]}
              />

            : 

              <button className="btn btn-primary" onClick={()=>{
                if (_props.currentUser?.role === undefined) {
                  navigate("/login");
                }
                
              }}>
                  {/* {isValidUser ? _props.currentUser?.name: "Login"} */}
                  Login
              </button>

          }

          
          <Link to="/panier">
            <button className="btn btn-primary" onClick={()=>{}}>Mon panier</button>
          </Link>
      </div>
      
    </header>
  );
}
