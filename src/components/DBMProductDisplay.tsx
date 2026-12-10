// all DBM components share the same css file
import "../pages/DBManagement.css"


import type { Product } from "../api/entities/Product";
import { DBMProductEditiingModal } from "./DBMProductEditiingModal";
import { ModalTrigger } from "./ModalTrigger";
import { ModalAbstraction } from "./ModalAbstraction";
import { usersRepository } from "../api/UsersRepository";
import { productsRepository } from "../api/ProductsRepository";



interface DBMProductDisplay {
    product: Product;
    updateDisplays: ()=>void;

}

export function DBMProductDisplay(_props: DBMProductDisplay) {

    if (_props.product.id === undefined) {
        console.error("PRODUCT_DISPLAY_ERROR: product.id is undefined!!");
        return;
    }
    
    if (_props.product.name === undefined) {
        console.error("PRODUCT_DISPLAY_ERROR: product.name is undefined!!");
        return;
    }

    const triggerId = _props.product.name + "-"+ _props.product.id

    return (
        <div className="dbm-item-display">
            <div className="dbm-info">
                <div>id: {_props.product.id} </div>
                <div>nom: {_props.product.name} </div>
                <div>marque: {_props.product.brand} </div>
                <div>prix: {_props.product.price} </div>
                <div>quantité: {_props.product.quantityAvailable} </div>
            </div>
            <div className="dbm-actions">
                <ModalTrigger id={triggerId} 
                    className="btn btn-primary"
                    body={
                        "modifier"
                    }
                />

                <DBMProductEditiingModal 
                    updateDisplays={_props.updateDisplays} 
                    product={_props.product} 
                    triggerId={_props.product.name + "-"+ _props.product.id}
                />

                <ModalTrigger id="remove"
                    className="btn btn-danger"
                    body={
                        "supprimer"
                    }
                />

                <ModalAbstraction triggerId="remove"
                    header={
                        <div>
                            <h3>Supprimer un produit</h3>
                        </div>
                    }
                    body={
                        <div>
                            <div>
                                id: {_props.product.id}
                            </div>
                            <div>
                                name: {_props.product.name}
                            </div>
                            Voulez-vous supprimer ce produit?
                        </div>
                    }
                    footer={
                        <div>
                            <button className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Fermer
                            </button>

                            <button className="btn btn-danger"
                                data-bs-dismiss="modal"
                                onClick={()=>{
                                    if (_props.product.id !== undefined){
                                        productsRepository.deleteProduct(_props.product.id);
                                    }
                                    else {
                                        console.error("ERROR: PRODUCT HAS NOT BEEN DELETED");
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

        </div>
    )
}


