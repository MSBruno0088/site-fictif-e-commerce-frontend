// all DBM components share the same css file
import "../pages/DBManagement.css"



import type { User } from "../api/entities/User";





interface DBMUserDisplayProps {
    user: User;
}

export function DBMUserDisplay(_props: DBMUserDisplayProps) {
    return (
        <div className="dbm-item-display">
            <div className="dbm-info">
                <div>id: {_props.user.id} </div>
                <div>nom: {_props.user.name} </div>
                <div>email: {_props.user.email} </div>
                <div>role: {_props.user.role} </div>
            </div>
            <div className="dbm-actions">
                <button className="btn btn-primary">modifier</button>
                <button className="btn btn-danger">supprimer</button>
            </div>

        </div>
    )
}