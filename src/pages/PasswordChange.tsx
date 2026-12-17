import { useState } from 'react'
import './PasswordChange.css'
import type { User } from '../api/entities/User';
import { usersRepository } from '../api/UsersRepository';
import { useNavigate } from 'react-router-dom';


interface PasswordChangeProps {
    currentUser?: User;
}


export function PasswordChange(_props: PasswordChangeProps) {
    
    const [passwordInputType, setPasswordInputType] = useState<string>("password");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [message, setMessage] = useState<string>("");

    const navigate = useNavigate();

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
                <input type={passwordInputType} placeholder='********' size={40} maxLength={40}
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />
                
                <label>Confirmer votre nouveau mot de passe</label>                
                <input type={passwordInputType} placeholder='********' size={40} maxLength={40}
                    value={confirmPassword}
                    onChange={(e)=>setConfirmPassword(e.target.value)}
                />

                <div className='form-check'>               
                    <input className="form-check-input" onChange={togglePasswordInputType} type="checkbox" value="" id="checkDefault"/>
                    <label className="form-check-label" htmlFor="checkDefault">afficher le mot de passe</label>
                </div>

                
                <div style={{color: "red"}}>
                    {message}

                </div>

                <div className='form-butons'>
                    <button className='btn btn-primary' onClick={()=>{
                        setTimeout(()=>{
                            setMessage("");
                        }, 1500);

                        if (_props.currentUser === undefined) {
                            setMessage("l'utilisateur n'est pas valide");
                            return;
                        }

                        if (password !== confirmPassword) {
                            setMessage("la confirmation de votre mot de passe n'est pas valide");
                            return;
                        }
                        
                        _props.currentUser.password = password;
                        usersRepository.updateUser(_props.currentUser);

                        
                        navigate("/");


                    }}>Changer le mot de passe</button>
                </div>

                
            </div>
        </div>
    )
}