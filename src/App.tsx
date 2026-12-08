
import './App.css'

// BOOTSTRAP
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Footer } from "./components/Footer"
import { Navbar } from "./components/Navbar"
import { Routes, Route } from "react-router-dom"

import { NotFound } from "./pages/NotFountPage"
import { Accueil } from "./pages/Accueil"
import { Catalogue } from "./pages/Catalogue"
import { Page1 } from "./pages/Page1"
import { Page2 } from "./pages/Page2"
import { Tests } from './pages/Tests';
import { Cart } from './pages/Cart';
import { Commande } from './pages/Commande';
import { Confirmation } from './pages/Confirmation';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Verification } from './pages/VerificationCode';
import { PasswordChange } from './pages/PasswordChange'; import { ProductSheet } from './pages/ProductSheet';


// RESET SCROLL "https://www.saurabhmisra.dev/react-router-reset-scroll-page-transition/"
import { useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom"; 
import type { User } from './api/entities/User';
import { Profile } from './pages/Profile';


function App() {

  const [currentUser, setCurrentUser] = useState<User | undefined>(undefined);
  const [currentUserId, setCurrentUserId] = useState<number | undefined>(undefined);
  
  
  const handleSetCurrentUser = (user: User | undefined)=>{
    setCurrentUser(user);
  }
  
  const handleSetCurrentUserId = (id: number)=> {
    setCurrentUserId(id);
  }

  const location = useLocation();

  useLayoutEffect(() => {
      document.documentElement.scrollTo({ top:0, left:0, behavior: "instant" });
  }, [location.pathname]);


  return (
    <div className="App">

        <Outlet />

        <Navbar setCurrentUser={setCurrentUser} setCurrentUserId={setCurrentUserId} currentUser={currentUser} />
            
          <Routes>
            <Route path="/" element={<Accueil/>} />
            <Route path="/tests" element={<Tests />} /> 

            <Route path="/catalogue" element={<Catalogue />} />
            
            <Route path="/product-sheet/:productId" element={<ProductSheet/>}/>
            <Route path='/panier' element={<Cart />}/>
            <Route path="/commande" element={<Commande/>}/>
            <Route path="/confirmation" element={<Confirmation/>}/>
            <Route path="/login" element={<Login setCurrentUser={setCurrentUser} setCurrentUserId={setCurrentUserId}/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/verification-code" element={<Verification/>}/>
            <Route path="/password-change" element={<PasswordChange/>}/>
            <Route path="/profile" element={<Profile setCurrentUser={setCurrentUser} setCurrentUserId={setCurrentUserId} currentUser={currentUser} />}/>

            
            <Route path="/page1" element={<Page1/>} />
            <Route path="/page2" element={<Page2/>} />
            <Route path="*" element={<NotFound/>} />
          </Routes>

        <Footer />

        {/* <footer className="footer-test"></footer> */}
        
    </div>

    
  )
}

export default App
