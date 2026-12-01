import { useState } from "react"
import "./Login.css"

export function Login() {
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
                <input type="text" placeholder="moi@exemple.com" size={40} maxLength={40}/>
                <label>Mot de passe</label>
                <input type={passwordInputType} placeholder="**********" size={40} maxLength={40}/>

                                
                <div className='form-check'>               
                    <input className="form-check-input" onChange={togglePasswordInputType} type="checkbox" value="" id="checkDefault"/>
                    <label className="form-check-label" htmlFor="checkDefault">afficher le mot de passe</label>
                </div>
                
                <div className="login-butons">
                    
                    <button className="btn btn-outline-primary">je n'ai pas un compte</button>
                    <button className="btn btn-outline-dark">Mot de passe oublié</button>
                    <button className="btn btn-primary ">Me connecter</button>
                </div>
            </div>
        </div>
    )
}