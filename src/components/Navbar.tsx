
import './Navbar.css';
import { Dropdown } from './Dropdown';
import { Link, useNavigate } from 'react-router-dom';
import type { User } from '../api/entities/User';
import { ModalAbstration } from './ModalAbstraction';
import { ModalTrigger } from './ModalTrigger';
import { Profile } from '../pages/Profile';

interface NavbarProps {
  currentUser: User | undefined,
  setCurrentUserId: (id: number | undefined)=>void;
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

          {/* <span> {isValidUser && _props.currentUser?.name} </span> */}
          
          {/* <span>{isValidUser && _props.currentUser?.role}</span> */}
          
          {
            isValidUser && _props.currentUser?.role !== "none" ?

              <Dropdown className='btn btn-primary' autoclose='outside'
                name={isValidUser ? _props.currentUser?.name:"Login"}
                onClick={()=>{}}
                elements={[
                  <div>
                      <Profile setCurrentUser={_props.setCurrentUser} setCurrentUserId={_props.setCurrentUserId} currentUser={_props.currentUser}/>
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
