
import { useState } from 'react';
import './VerificationCode.css'
import {  useNavigate } from 'react-router-dom';
import { usersRepository } from '../api/UsersRepository';
import type { User } from '../api/entities/User';


interface VerificationCodeProps {
    setCurrentUser: (user: User | undefined)=>void;
}
export function Verification(_props: VerificationCodeProps) {

    
    const [inputEmail, setEmail] = useState<string>("");
    const [InputCode, setUserInputCode] = useState<string>("");
    


    const navigate = useNavigate();
    
    const code = "123456"; 
    
    const handleUserCode = ()=> {
        
        usersRepository.getAllUsers().then((_users)=>{
        
            if (_users === undefined)
                return;
            // console.log(_users);

            _users.forEach((_user)=> {

                if (_user.email === inputEmail && InputCode === code) {
                    _props.setCurrentUser(_user); 
                    navigate("/password-change");
                }
            });
        });
    }


    return (
        <div className='Verification'>
            
            <h3>Mot de passe oublié</h3>
            <div className='form-verification'>

                <p>Un code de vérification a été envoyé à votre addresse mail</p>
                
                
                <label htmlFor="">Email</label>
                <input placeholder='moi@exemple.com' size={40} maxLength={40} id="userEmail" type="text" 
                    value={inputEmail}
                    onChange={(e)=>{setEmail(e.target.value)}}
                />
                
                <label htmlFor="">Code</label>
                <input placeholder='123456' maxLength={6} id="userCode" type="text" 
                    value={InputCode}
                    onChange={(e)=>{setUserInputCode(e.target.value)}}
                
                />
                
                <div className='form-butons'>
                    <button className='btn btn-primary' onClick={()=>handleUserCode()}>Verifier</button>
                    
                </div>
            </div>
        </div>
    )
}