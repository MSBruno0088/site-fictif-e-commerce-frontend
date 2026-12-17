import type { User } from "../api/entities/User";
// import { productsRepository } from "../api/ProductsRepository";
import { usersRepository } from "../api/UsersRepository";
import { ModalAbstraction } from "./ModalAbstraction";


interface DBMUserDeleteModalProps {
    tridderId: string;
    user: User;
    updateDisplays: ()=>void;
}

export function DBMUserDeleteModal(_props: DBMUserDeleteModalProps ) {
    return (
        <div>
            
            <ModalAbstraction triggerId={_props.tridderId}
                header={
                    <div>
                        <h3>Supprimer un Utilisateur</h3>
                    </div>
                }
                body={
                    <div>
                        <div>
                            id: {_props.user.id}
                        </div>
                        <div>
                            name: {_props.user.name}
                        </div>
                        Voulez-vous supprimer cet utilisateur?
                    </div>
                }
                footer={
                    <div style={{display: "flex",gap: "1em"}}>
                        <button className="btn btn-secondary"
                            data-bs-dismiss="modal"
                        >
                            Fermer
                        </button>

                        {/* SUPPRIMER BUTTON */}
                        <button className="btn btn-danger"
                            data-bs-dismiss="modal"
                            onClick={()=>{
                                if (_props.user.id !== undefined){
                                    usersRepository.deleteUser(_props.user.id);
                                }
                                else {
                                    console.error("ERROR: USER HAS NOT BEEN DELETED");
                                }

                                if (_props.updateDisplays !== undefined)
                                    _props.updateDisplays();
                            }}
                        >
                            Supprimer   
                        </button>
                    </div>
                }
            />
        </div>
    )
}