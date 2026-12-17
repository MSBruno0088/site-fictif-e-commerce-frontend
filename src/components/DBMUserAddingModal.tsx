                                                                                                    // all DBM components share the same css file
import { useEffect, useState } from "react";
import "../pages/DBManagement.css"

import { ModalAbstraction } from "./ModalAbstraction";
import { usersRepository } from "../api/UsersRepository";
// import { Cart } from "../pages/Cart";





interface DBMUserAddingModalProps {
    triggerId: string;
    updateDisplays?: ()=>void;
}

export function DBMUserAddingModal(_props: DBMUserAddingModalProps) {

    const [userName, setUserName] = useState<string>("");
    const [userEmail, setUserEmail] = useState<string>("");
    const [userPassword, setUserPassword] = useState<string>("")
    const [userConfirmPassword, setUserConfirmPassword] = useState<string>("");
    const [userRole, setUserRole] = useState<string>("");
    
    const [radClient, setRadClient] = useState<boolean>();
    const [radManager, setRadManager] = useState<boolean>();


    const [status, setStatus] = useState<[string, string]>(["red",""])


    const setDefaultConfig = ()=>{
        setUserName("");
        setUserEmail("");
        setUserPassword("");
        setUserRole("");

        setRadClient(false);
        setRadManager(false);
    } 

    useEffect(()=> {
        setDefaultConfig();
    }, [])

    return (
        <div>
            <ModalAbstraction triggerId={_props.triggerId} 
                dataBsBackdrop="static"
                // dataBsKeyboard={false}
                header={
                    <div>
                        <h3>Ajouter un utilisateur</h3>
                    </div>
                }
                body={
                    <div>
                        <div className="editing-form">
                            <label>Nom</label>
                            <input type="text" onChange={(e)=>setUserName(e.target.value)} value={userName} size={40} maxLength={40}/>

                            <label>Email</label>
                            <input type="text" onChange={(e)=>setUserEmail(e.target.value)} value={userEmail} size={40} maxLength={40}/>

                            <label>Mot de passe</label>
                            <input type="text" onChange={(e)=>setUserPassword(e.target.value)} value={userPassword} size={40} maxLength={40}/>

                            <label>Confirmer votre mot de passe</label>
                            <input type="text" onChange={(e)=>setUserConfirmPassword(e.target.value)} value={userConfirmPassword} size={40} maxLength={40}/>

                            <label>Role</label>

                            <div className="dbm-role-options" style={{display: "flex", gap: "1em"}}>
                                <div className="form-check" >
                                    <input className="form-check-input" type="radio" value="" id="radio-client"
                                        checked={radClient}
                                        onChange={(e)=>{
                                            if (e.target.checked) {
                                                setRadClient(true);
                                                setRadManager(false);
                                                setUserRole("client")
                                            }
                                        }}
                                    />
                                    <label className="form-check-label" htmlFor="radio-client">
                                        Client
                                    </label>
                                </div>

                                <div className="form-check" >
                                    <input className="form-check-input" type="radio" value="" id="radio-manager" 
                                        checked={radManager}
                                        onClick={(e)=>{
                                            let target = e.target as HTMLInputElement; 
                                            if (target.checked) {
                                                setRadClient(false);
                                                setRadManager(true);
                                                setUserRole("manager")
                                                
                                            }
                                        }}

                                    />
                                    <label className="form-check-label" htmlFor="radio-manager">
                                        Manager
                                    </label>
                                </div>

                            </div>

                        </div>

                        <div style={{color: status[0]}}>
                            {status[1]}
                        </div>
                    </div>
                }

                footer={
                    <div style={{display:"flex",gap: '1em'}}>
                        <button type="button" className="btn btn-secondary" 
                            data-bs-dismiss="modal"
                            onClick={()=>{}}
                        >
                            Fermer
                        </button>

                        <button className="btn btn-success"
                            // data-bs-dismiss="modal"

                            onClick={()=>{
                                
                                setTimeout(()=>{
                                    setStatus(["red",""]);
                                }, 2000);

                                if (userName.length < 3){
                                    setStatus(["red","le nom est trop grand"]);
                                    return;
                                }
                                
                                let emailId = userEmail.split("@").at(0);
                                let emailProviter = userEmail.split("@").at(1);
                                
                                if (!userEmail.includes("@") || 
                                    emailId?.length === undefined ||
                                    emailProviter === undefined ||
                                    
                                    emailProviter.length < 5
                                ){
                                    setStatus(["red","l'addresse email n'est pas valide"]);
                                    return;
                                }
                                if (emailId.length < 5 ) {
                                    setStatus(["red","l'addresse email n'est pas valide, l'identifiant est trop court"]);
                                    return;
                                }

                                if (userPassword !== userConfirmPassword) {
                                    setStatus(["red","la confirmation de votre mot de passe n'est pas valide"]);
                                    return;
                                }
                                
                                if (userRole !== "client" && userRole !== "manager") {
                                    setStatus(["red", "le role du client n'est pas valide"]);
                                    return;
                                }

                                let emailAlrearyExists = false;

                                usersRepository.getAllUsers().then((_users)=>{
                                    if (_users !== undefined){
                                        _users.map((_user)=>{
                                            if (userEmail === _user.email){
                                                emailAlrearyExists = true;
                                            }            
                                        })
                                    }
                                });

                                if (emailAlrearyExists) {
                                    setStatus(["red", "cet addresse email est déjà utilisé"]);
                                    return;
                                }
                                
                                let newUser = {name: userName, email: userEmail, password: userPassword, role: userRole, cart: []};
                                
                                // add user
                                usersRepository.createUser(newUser);
                                


                                if (_props.updateDisplays !== undefined)
                                    _props.updateDisplays();
                                
                                setStatus(["green","produit créé"]);
                                setDefaultConfig();
                 
                            }}
                        >
                            Ajouter
                        </button>

                    </div>
                }
            />
        </div>
    )
}