import { useNavigate } from 'react-router-dom';
import type { User } from '../api/entities/User'
import './Profile.css'

interface ProfileProps {
    currentUser?: User,
    setCurrentUser: (user: User | undefined)=>void;
}

export function Profile(_props: ProfileProps) {
    const navigate = useNavigate();

    let isValidUser: boolean = _props.currentUser !== undefined ? true : false;

    return (
        <div className='Profile'>
            <div>Nom: {_props.currentUser?.name} </div>
            <div>Email: {_props.currentUser?.email}</div>

            <div style={{display: "flex", justifyContent: "end"}}>

                <button className='btn btn-outline-danger'
                    onClick={()=>{
                        _props.setCurrentUser(undefined);
                        navigate("/login");
                    }}    
                >
                    Déconnecter
                </button>
            </div>

        </div>
    )
}