
import { useState } from 'react';
import './VerificationCode.css'
import { Link } from 'react-router-dom';


export function Verification() {

    const [canChangePassword, setCanChangePassword] = useState<boolean>(false);
    const [userInputCode, setUserInputCode] = useState<string>("");
    
    // this logic should not be handled here
    // the code should be sent to the "server side"
    // and then validated there, if it was a positive allow to change the password
    
    const code = "123456"; 

    const handleUserCode = (userCode: string)=> {
        if (userCode === code) {
            // go to change password page 
            setCanChangePassword(true);
        }
        else setCanChangePassword(false)
    }


    return (
        <div className='Verification'>
            
            <h3>Mot de passe oublié</h3>
            <div className='form-verification'>

                <p>Un code de vérification a été envoyé à votre addresse mail</p>
                
                <label htmlFor="">Code</label>
                <input placeholder='123456' maxLength={6} id="userCode" type="text" onChange={(e)=>{setUserInputCode(e.target.value)}}/>
                
                <div className='form-butons'>
                    <button className='btn btn-primary' onClick={()=>handleUserCode(userInputCode)}>Verifier</button>
                    
                    {
                        canChangePassword&& 
                        <Link to="/password-change">
                            <button className='btn btn-primary'>changer le mot de passe</button>
                        </Link>
                    }
                </div>
            </div>
        </div>
    )
}