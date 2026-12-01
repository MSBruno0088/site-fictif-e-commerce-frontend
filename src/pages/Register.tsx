import { useEffect, useState } from 'react'
import './Register.css'

/*
https://www.w3schools.com/tags/att_input_type_password.asp
*/

export function Register() {
    const [passwordInputType, setPasswordInputType] = useState<string>("password")

    const togglePasswordInputType = ()=>{
        if (passwordInputType === "password")
            setPasswordInputType("text")
        else
            setPasswordInputType("password")
    }

    // useEffect(()=>{
    //     togglePasswordInputType();
    // }, [])

    return (
        <div className='Register'>
            <h3>Registrer</h3>
            <div className='form-register'>

                <label>Nom complet:</label>
                <input type="text" placeholder='prénom nom' size={40} maxLength={40}/>
                <label>Email:</label>
                <input type="text" placeholder='moi@exemple.com' size={40} maxLength={40}/>

                <label>Mot de passe</label>                
                <input type={passwordInputType} placeholder='********' size={40} maxLength={40}/>
                
                <label>Confirmer votre mot de passe</label>                
                <input type={passwordInputType} placeholder='********' size={40} maxLength={40}/>
                
                <div className='form-check'>               
                    <input className="form-check-input" onChange={togglePasswordInputType} type="checkbox" value="" id="checkDefault"/>
                    <label className="form-check-label" htmlFor="checkDefault">afficher le mot de passe</label>
                </div>

                <div className='form-butons'>
                    <button className='btn btn-outline-primary'>j'ai déjà un compte</button>
                    <button className='btn btn-primary'>Me registrer</button>

                </div>
            </div>
        </div>
    )
}