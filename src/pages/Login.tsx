import { useState } from "react"
import "./Login.css"
import { Link, useNavigate } from "react-router-dom"
import React from "react";

interface LoginProps {

}

export function Login(_props:LoginProps) {
    // https://www.geeksforgeeks.org/reactjs/reactjs-usenavigate-hook/
    const navigate = useNavigate();

    const [passwordInputType, setPasswordInputType] = useState<string>("password")

    const togglePasswordInputType = ()=>{
        if (passwordInputType === "password")
            setPasswordInputType("text")
        else
            setPasswordInputType("password")
    }



    return (
        <div className="Login">
            <h3>Login</h3>
            <div className="form-login">
                <label>Email</label>
                <input id="email-input" type="text" placeholder="moi@exemple.com" size={40} maxLength={40}/>
                <label>Mot de passe</label>
                <input id="password-input" type={passwordInputType} placeholder="**********" size={40} maxLength={40}/>

                                
                <div className='form-check'>               
                    <input className="form-check-input" onChange={togglePasswordInputType} type="checkbox" value="" id="checkDefault"/>
                    <label className="form-check-label" htmlFor="checkDefault">afficher le mot de passe</label>
                </div>
                
                <div className="login-butons">
                    
                    <Link to={"register"}>
                        <button className="btn btn-outline-primary">je n'ai pas un compte</button>
                    </Link>
                    <Link to={"/verification-code"}>
                        <button className="btn btn-outline-dark">Mot de passe oublié</button>
                    </Link>

                    <button className="btn btn-primary " onClick={()=>{
                        navigate("/login");
                    }}>Me connecter</button>
                </div>
            </div>
        </div>
    )
}