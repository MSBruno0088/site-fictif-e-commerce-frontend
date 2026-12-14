import type { Product } from "../api/entities/Product";
import { productsRepository } from "../api/ProductsRepository";
import { ModalAbstraction } from "./ModalAbstraction";


interface DMBProductDeleteModalProps {
    tridderId: string;
    product: Product;
    updateDisplays: ()=>void;
}

export function DMBProductDeleteModal(_props: DMBProductDeleteModalProps ) {
    return (
        <div>
            
            <ModalAbstraction triggerId={_props.tridderId}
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
    )
}