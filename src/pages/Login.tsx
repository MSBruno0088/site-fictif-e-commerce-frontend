import { useState } from "react"
import "./Login.css"
import { Link, useNavigate } from "react-router-dom"
import type { User } from "../api/entities/User";
import { usersRepository } from "../api/UsersRepository";

interface LoginProps {
    setCurrentUser: (user: User | undefined)=>void;
}

export function Login(_props:LoginProps) {
    // https://www.geeksforgeeks.org/reactjs/reactjs-usenavigate-hook/
    const navigate = useNavigate();

    const [passwordInputType, setPasswordInputType] = useState<string>("password");
    const [status, setStatus] = useState<string[]>(["",""]);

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
                
                <div style={{color: status[0]}}>
                    {status[1]}
                </div>

                <div className="login-butons">
                    
                    <Link to={"/register"}>
                        <button className="btn btn-outline-primary">je n'ai pas un compte</button>
                    </Link>
                    <Link to={"/verification-code"}>
                        <button className="btn btn-outline-dark">Mot de passe oublié</button>
                    </Link>

                    <button className="btn btn-primary " onClick={()=>{
                        const emailInput = document.getElementById("email-input") as HTMLInputElement;
                        const passwordInput = document.getElementById("password-input") as HTMLInputElement;
                        
                        let email = emailInput.value;
                        let password = passwordInput.value;
                        
                        // console.log("email: "+email+" password: "+password);

                        setTimeout(()=>{
                            setStatus(["", ""]);
                        }, 1500);
                        
                        usersRepository.login(email, password).then((user)=>{
                            
                            if (user !== undefined) {
                                
                                _props.setCurrentUser(user);
                                console.log("you are logged in");                                
                                console.log("name: "+user.name+" id: "+user.id);

                                setStatus(["green", "vous êtes connécté"]);
                                
                                setTimeout(()=>{
                                    navigate("/");
                                }, 500);
                            }
                            else {
                                console.log("failed to sign in");
                                setStatus(["red","login échoué"])

                                navigate("/login");
                            }

                        })

                        

                            

                    
                    }}>Me connecter</button>
                </div>
            </div>
        </div>
    )
}