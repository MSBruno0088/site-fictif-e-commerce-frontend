import { useEffect, useState } from 'react'
import './Register.css'
import { Link, useNavigate } from 'react-router-dom'
import { usersRepository } from '../api/UsersRepository'
import type { User } from '../api/entities/User';

/*
https://www.w3schools.com/tags/att_input_type_password.asp
*/

interface RegisterProps {

}

export function Register(_props: RegisterProps) {
    const [users, setUsers] = useState<User[]>([]);
    const [passwordInputType, setPasswordInputType] = useState<string>("password")
    const [message, setMessage] = useState<string>("");

    const navigate = useNavigate();

    
    useEffect(()=>{
        const result = usersRepository.getAllUsers();
        if (result !== undefined) {
            result.then((_users)=>{
                if (_users !== undefined) {
                    setUsers(_users)

                }
            })
        }
    },[]);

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
                <input id='name-input' type="text" placeholder='prénom nom' size={40} maxLength={40}/>
                
                <label>Email:</label>
                <input id='email-input' type="text" placeholder='moi@exemple.com' size={40} maxLength={40}/>

                <label>Mot de passe</label>                
                <input id='password-input' type={passwordInputType} placeholder='********' size={40} maxLength={40}/>
                
                <label>Confirmer votre mot de passe</label>                
                <input id='confirm-password-input' type={passwordInputType} placeholder='********' size={40} maxLength={40}/>
                
                <div className='form-check'>               
                    <input className="form-check-input" onChange={togglePasswordInputType} type="checkbox" value="" id="checkDefault"/>
                    <label className="form-check-label" htmlFor="checkDefault">afficher le mot de passe</label>
                </div>

                <span style={{color: "red"}}>
                    {message}
                </span>

                <div className='form-butons'>
                    <Link to={"/login"}>
                        <button className='btn btn-outline-primary'>j'ai déjà un compte</button>
                    </Link>

                    <button className='btn btn-primary' onClick={()=>{

                        const nameInput = document.getElementById("name-input") as HTMLInputElement;
                        const emailInput = document.getElementById("email-input") as HTMLInputElement;
                        const passwordInput = document.getElementById("password-input") as HTMLInputElement;
                        const confirmPasswordInput = document.getElementById("confirm-password-input") as HTMLInputElement;
                        
                        let name = nameInput?.value;
                        let email = emailInput?.value;
                        let password = passwordInput?.value;
                        let confirmPassword = confirmPasswordInput?.value;

                        // validation
                        if (name.length > 20){
                            setMessage("le nom est trop grand");
                            return;
                        }
                        
                        let emailId = email.split("@").at(0);
                        let emailProviter = email.split("@").at(1);
                        
                        if (!email.includes("@") || 
                            emailId?.length === undefined ||
                            emailProviter === undefined ||
                            emailId.length < 5 ||
                            emailProviter.length < 5
                        ){
                            setMessage("l'addresse email n'est pas valide");
                            return;
                        }

                        if (password !== confirmPassword) {
                            setMessage("la confirmation de votre mot de passe n'est pas valide");
                            return;
                        }

                        let shouldStop = false;
                        // verifie si existe un autre compte avec le meme email
                        users.map((_user)=>{
                            if (_user.email === email) {
                                shouldStop = true;
                            }
                        })

                        if (shouldStop) {
                            setMessage("ce adresse mail est déjà régistré");
                            return;
                        }

                        usersRepository.createUser(
                            {name: name, email: email,password: password, role: "client", cart: []}
                        );

                        navigate("/");

                    }}>Me registrer</button>

                </div>
            </div>
        </div>
    )
}