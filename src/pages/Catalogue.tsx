import React, { useEffect, useState } from "react"

import "./Catalogue.css"


import { Dropdown } from "../components/Dropdown"
import { ModalAbstration } from "../components/ModalAbstraction";
import { CatalogItemDisplay } from "../components/CatalogItemDisplay";
import { ProductSheet } from "./ProductSheet";
import { ModalTrigger } from "../components/ModalTrigger";
// import { CatalogItemDisplay } from "../components/CatalogItemDisplay"
// import { Link } from "react-router-dom";
// import { ModalAbstration } from "../components/ModalAbstraction";
// import { FicheProduit } from "./FicheProduit";
// import { Button } from "bootstrap";

// pour lier le catalogue en filtrant des articles
// https://reactrouter.com/api/components/Link


// interface CatalogueProps {

// }

export function Catalogue(): React.JSX.Element {

    let [productId, setProductId] = useState<number>(0);
    // avoir accès à tous les produits de la boutique

    // exemple
    const produits: Array<number> = Array<number>(1,2,3,4,5);

    
    return (
        <div style={{padding: "1em"}}>
            <div className="filters-container">
                <Dropdown btnClass="btn btn-secondary" name="Catégorie"/>
                <Dropdown btnClass="btn btn-secondary" name="Prix"/>
                <Dropdown btnClass="btn btn-secondary" name="Type"/>
                <Dropdown btnClass="btn btn-secondary" name="Couleur"/>
                <Dropdown btnClass="btn btn-secondary" name="Taile"/>
                <button type="button" className="btn btn-primary">Filtrer</button>
            </div>

            <div className="items-display">
                {// js
                    produits.map((_num,index) => 
                        <div>

                            {/* <CatalogItemDisplay imageSrc="assets/catalogue/pantalon.jpg"/> */}
                            
                            {/* RAPPELE ne pas créer un autre modal réutilise le modal actif pour inspecter d'autres produits */}
                            <ModalTrigger id="modal-trigger" className="modal-trigger"
                                OnClick={()=>{setProductId(index)}}
                                body={
                                    <CatalogItemDisplay name={"id-"+index} imageSrc="assets/catalogue/pantalon.jpg"
                                />}
                            />
                            <ModalAbstration triggerId="modal-trigger"  size="extra-large"
                                header={<></>}
                                body={<ProductSheet productId={productId}/>}
                                // footer={<button data-bs-dismiss="modal"></button>}
                            />
                            
                        </div>
                    )
                }
            </div>

        </div>
    )
}