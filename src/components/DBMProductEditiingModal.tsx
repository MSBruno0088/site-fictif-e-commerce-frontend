

import { useEffect, useState } from "react";
import type { Product } from "../api/entities/Product";
import { ModalAbstraction } from "./ModalAbstraction";
import { productsRepository } from "../api/ProductsRepository";
// import { useNavigate } from "react-router-dom";

interface DBMProductEditiingModalProps {
    product: Product;
    triggerId: string;
    updateDisplays?: ()=>void;
}

export function DBMProductEditiingModal(_props: DBMProductEditiingModalProps) {

    const [productName, setDisplaningName] = useState<string>("");
    const [productBrand, setDisplaningBrand] = useState<string>("");
    const [productPrice, setDisplaningPrice] = useState<string>("");
    const [productQuantity, setDisplaningQuantity] = useState<string>("");

    const [status, setStatus] = useState<[string, string]>(["red",""])
    

    // const navigate = useNavigate();

    const setDefaultModalConfig = ()=> {
        setDisplaningName(_props.product.name);
        setDisplaningBrand(_props.product.brand);
        setDisplaningPrice(_props.product.price.toString());
        setDisplaningQuantity(_props.product.quantityAvailable.toString());

    }

    useEffect(()=>{

        setDefaultModalConfig();
        
    }, []);



    let isValidProduct = _props.product !== undefined ? true : false;
    if (!isValidProduct) {
        console.error("INVALID PRODUCT");
    }

    return (
        <div>
            <ModalAbstraction triggerId={_props.triggerId} 
                    dataBsBackdrop="static"
                    dataBsKeyboard={false}
                    header={
                        <div>
                            <h3>Modifier un produit</h3>
                        </div>
                    }
                    body={
                        <div className="editing-form">
                            <label>Nom:</label>
                            {/*                                                   #gpt  */}
                            <input id='product-name-input' type="text" onChange={(e)=>setDisplaningName(e.target.value)} value={productName} placeholder="Nouveau nom" size={40} maxLength={40}/>

                            
                            <label>Marque:</label>
                            <input id='product-brand-input' type="text" onChange={(e)=>setDisplaningBrand(e.target.value)} value={productBrand} placeholder="Nouvelle marque" size={40} maxLength={40}/>

                            
                            <label>Prix:</label>
                            <input id='product-price-input' type="text" onChange={(e)=>setDisplaningPrice(e.target.value)} value={productPrice} placeholder="Nouveau prix" size={40} maxLength={40}/>

                            <label>Quantité:</label>
                            <input id='product-quantity-input' type="text" onChange={(e)=>setDisplaningQuantity(e.target.value)} value={productQuantity} placeholder="Nouvelle quantité" size={40} maxLength={40}/>

                            <div style={{color: status[0]}}>
                                {status[1]}
                            </div>

                        </div>
                    }
                    footer={
                        <div style={{display: "flex", gap: "1em"}}>
                            
                            <button type="button" className="btn btn-secondary" 
                                data-bs-dismiss="modal"
                                onClick={()=>{
                                    setDefaultModalConfig();
                                }}
                            >
                                Close
                            </button>

                            <button className="btn btn-success"
                                // data-bs-dismiss={"modal"}

                                onClick={()=>{
                                    // save


                                    console.log("name: "+productName);
                                    console.log("brand: "+productBrand);
                                    console.log("price: "+productPrice);
                                    console.log("quantity: "+ productQuantity);


                                    console.log("name: "+productName);
                                    console.log("brand: "+productBrand);
                                    console.log("price: "+productPrice);
                                    console.log("quantity: "+productQuantity);

                                    // validation

                                    if (productName.length < 3) {
                                        setStatus(["red","le nom est trop court"]);
                                        return;
                                    }


                                    if (productBrand.length < 2) {
                                        setStatus(["red","la marque est trop courte"]);
                                        return;
                                    }

                                    if (Number(productPrice) <= 0) {
                                        setStatus(["red","le prix ne peut pas être égal ou inférieur à 0"]);
                                        return;
                                    }

                                    if (Number(productQuantity) <= 0) {
                                        setStatus(["red","la quantité ne peut pas être égal ou inférieur à 0"]);
                                        return;
                                    }
                                    
                                    setStatus(["green","enrégistré"]);
                                    
                                    // copy
                                    let updatedProduct = {..._props.product};
                                    updatedProduct.name = productName;
                                    updatedProduct.brand = productBrand;
                                    updatedProduct.price = Number(productPrice);
                                    updatedProduct.quantityAvailable = Number(productQuantity);

                                    productsRepository.updateProduct(updatedProduct);
                                    
                                    if (_props.updateDisplays !== undefined)
                                        _props.updateDisplays();
                                    
                                    // https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
                                    
                                    setTimeout(()=>{
                                        setStatus(["green",""]);

                                    }, 1500);

                                }}
                            >
                                Sauvegarder
                            </button>

                        </div>
                    }
                />
        </div>
    )
}
