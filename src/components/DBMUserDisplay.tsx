// all DBM components share the same css file
import "../pages/DBManagement.css"



import type { User } from "../api/entities/User";
import { ModalTrigger } from "./ModalTrigger";
import { DBMUserEditingModal } from "./DBMUserEditingModal";
import { DBMUserDeleteModal } from "./DBMUserDeleteModal";


interface DBMUserDisplayProps {
    user: User;
    updateDisplays: ()=>void;
}

export function DBMUserDisplay(_props: DBMUserDisplayProps) {
    
    
    // YEAH IT IS NECESSARY!!!! 
    const modifyUserTriggerId = "modify-user-"+_props.user.name + "-" + _props.user.id;
    const deleteUserId = "delete-user-"+_props.user.name + "-" + _props.user.id;
    
    return (
        <div className="dbm-item-display">
            <div className="dbm-info">
                <div>id: {_props.user.id} </div>
                <div>nom: {_props.user.name} </div>
                <div>email: {_props.user.email} </div>
                <div>role: {_props.user.role} </div>
            </div>
            <div className="dbm-actions">

                {/* MODIFY USER BUTTON*/}
                <ModalTrigger id={modifyUserTriggerId}
                    body={
                        "modifier"
                    }
                />

                {/* MODIFY USER MODAL */}
                <DBMUserEditingModal triggerId={modifyUserTriggerId}
                    updateDisplays={_props.updateDisplays}
                    user={_props.user}
                />

                
                {/* DELETE USER BUTTON */}
                <ModalTrigger id={deleteUserId}
                    className="btn btn-danger"
                    body={
                        "supprimer"
                    }
                />

                {/* DELETE USER MODAL */}
                <DBMUserDeleteModal tridderId={deleteUserId}
                    updateDisplays={_props.updateDisplays}
                    user={_props.user}
                />


            </div>

        </div>
    )
}