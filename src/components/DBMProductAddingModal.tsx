// all DBM components share the same css file
import { useEffect, useState } from "react";
import "../pages/DBManagement.css"

import { ModalAbstraction } from "./ModalAbstraction";
import { productsRepository } from "../api/ProductsRepository";





interface DBMProductAddingModalProps {
    triggerId: string;
    updateDisplays?: ()=>void;
}

export function DBMProductAddingModal(_props: DBMProductAddingModalProps) {
    
    const [productName, setDisplaningName] = useState<string>("");
    const [productBrand, setDisplaningBrand] = useState<string>("");
    const [productPrice, setDisplaningPrice] = useState<string>("");
    const [productQuantity, setDisplaningQuantity] = useState<string>("");

    const [status, setStatus] = useState<[string, string]>(["red",""])
    
    useEffect(()=> {
        setDisplaningName("");
        setDisplaningBrand("");
        setDisplaningPrice("");
        setDisplaningQuantity("");

    }, [])

    return (
        <div>

            <ModalAbstraction triggerId={_props.triggerId} 
                dataBsBackdrop="static"
                // dataBsKeyboard={false}
                header={
                    <div>
                        <h3>Ajouter un Produit</h3>
                    </div>
                }
                body={
                    <div>
                        <div className="editing-form">
                            <label>Nom:</label>
                            <input id='product-name-input' type="text" onChange={(e)=>setDisplaningName(e.target.value)} value={productName} size={40} maxLength={40}/>

                            <label>Marque:</label>
                            <input id='product-brand-input' type="text" onChange={(e)=>setDisplaningBrand(e.target.value)} value={productBrand} size={40} maxLength={40}/>

                            
                            <label>Prix:</label>
                            <input id='product-price-input' type="text" onChange={(e)=>setDisplaningPrice(e.target.value)} value={productPrice} size={40} maxLength={40}/>

                            <label>Quantité:</label>
                            <input id='product-quantity-input' type="text" onChange={(e)=>setDisplaningQuantity(e.target.value)} value={productQuantity} size={40} maxLength={40}/>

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
                                }, 1500);

                                if (productName.length < 3) {
                                    setStatus(["red","le nom est trop court"])
                                    return;
                                }


                                if (productBrand.length < 2) {
                                    setStatus(["red","la marque est trop courte"])
                                    return;
                                }

                                if (Number(productPrice) <= 0) {
                                    
                                    setStatus(["red","le prix ne peut pas être égal ou inférieur à 0"])
                                    return;
                                }

                                if (Number(productQuantity) <= 0) {
                                    
                                    setStatus(["red","la quantité ne peut pas être égal ou inférieur à 0"])
                                    return;
                                }
                                
                                
                                // copy
                                let newProduct = {name: productName, brand: productBrand, price: Number(productPrice), quantityAvailable: Number(productQuantity)};

                                productsRepository.createProduct(newProduct);
                                
                                if (_props.updateDisplays !== undefined)
                                    _props.updateDisplays();
                                
                                setStatus(["green","produit créé"]);
                 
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