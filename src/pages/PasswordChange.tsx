import { useState } from 'react'
import './PasswordChange.css'



export function PasswordChange() {
    
    const [passwordInputType, setPasswordInputType] = useState<string>("password")

    const togglePasswordInputType = ()=>{
        if (passwordInputType === "password")
            setPasswordInputType("text")
        else
            setPasswordInputType("password")
    }

    
    return (
        <div className='Password-change'>
            
            <h3>Changez le mot de passe</h3>
            <div className='form-password-change'>
                <p>Crée un nouveau mot de passe</p>

                
                

                <label>Nouveau mot de passe</label>                
                <input type={passwordInputType} placeholder='********' size={40} maxLength={40}/>
                
                <label>Confirmer votre nouveau mot de passe</label>                
                <input type={passwordInputType} placeholder='********' size={40} maxLength={40}/>

                <div className='form-check'>               
                    <input className="form-check-input" onChange={togglePasswordInputType} type="checkbox" value="" id="checkDefault"/>
                    <label className="form-check-label" htmlFor="checkDefault">afficher le mot de passe</label>
                </div>

                <div className='form-butons'>
                    <button className='btn btn-primary' onClick={()=>{/*validade password */}}>Changer le mot de passe</button>

                </div>
            </div>
        </div>
    )
}