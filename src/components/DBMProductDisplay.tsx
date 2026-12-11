// all DBM components share the same css file
import "../pages/DBManagement.css"


import type { Product } from "../api/entities/Product";
import { DBMProductEditiingModal } from "./DBMProductEditiingModal";
import { ModalTrigger } from "./ModalTrigger";
import { DMBProductDeleteModal } from "./DBMProductDeleteModal";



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

    
    // YEAH IT IS NECESSARY!!!! 
    const modifyProductTriggerId = "modify-product-"+_props.product.name + "-"+ _props.product.id;
    const deleteProductId = "delete-product-"+_props.product.name + "-"+ _props.product.id;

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
                <ModalTrigger id={modifyProductTriggerId} 
                    className="btn btn-primary"
                    body={
                        "modifier"
                    }
                />

                <DBMProductEditiingModal 
                    updateDisplays={_props.updateDisplays} 
                    product={_props.product} 
                    triggerId={modifyProductTriggerId}
                />

                <ModalTrigger id={deleteProductId}
                    className="btn btn-danger"
                    body={
                        "supprimer"
                    }
                />
                <DMBProductDeleteModal tridderId={deleteProductId}
                    updateDisplays={_props.updateDisplays}
                    product={_props.product}
                />

            </div>

        </div>
    )
}


