import React, { useEffect, useState } from "react"

import "./Catalogue.css"


import { Dropdown } from "../components/Dropdown"
import { ModalAbstration } from "../components/ModalAbstraction";
import { CatalogItemDisplay } from "../components/CatalogItemDisplay";
import { ProductSheet } from "./ProductSheet";
import { ModalTrigger } from "../components/ModalTrigger";
import { userPresenter } from "../backend/prensenters/UsersPresenter";
// import { CatalogItemDisplay } from "../components/CatalogItemDisplay"
// import { Link } from "react-router-dom";
// import { ModalAbstration } from "../components/ModalAbstraction";
// import { FicheProduit } from "./FicheProduit";
// import { Button } from "bootstrap";

// pour lier le catalogue en filtrant des articles
// https://reactrouter.com/api/components/Link


// interface CatalogueProps {

// }

/*
Hauts : T-shirt, chemise, polo, pull, débardeur, body, bustier, crop top. ⁠
Bas : Pantalon (jean, chino, costume), short, jupe, bermuda. ⁠
Ensemble : Robe, combinaison, salopette, kimono, peignoir, pyjama. ⁠
Sur-vêtements : Manteau, doudoune, blouson, veste, trench, parka, cape. ⁠
Accessoires et autres : Chaussures, chapeaux, écharpes, sous-vêtements. ⁠
*/

function FilterOption(name: string, filterType: string, onClick?:React.MouseEventHandler<HTMLInputElement>) {
    return (
        <div style={{marginTop: "1em"}}>
            <input type="checkbox" className="btn-check" onClick={onClick} id={filterType+"-"+name} autoComplete="off"/>
            <label className="btn btn-outline-primary" htmlFor={filterType+"-"+name}>{name}</label>
        </div>
    )
}

export function Catalogue(): React.JSX.Element {

    let [productId, setProductId] = useState<number>(0);
    // avoir accès à tous les produits de la boutique

    // exemple
    const produits: Array<number> = Array<number>(1,2,3,4,5);
        

    return (
        <div style={{padding: "1em"}}>
            <div className="filters-container">
                <Dropdown btnClass="btn btn-secondary" name="Catégorie" autoclose="outside"
                    elements={[
                        FilterOption("Tout", "category"),
                        FilterOption("Hommes", "category"),
                        FilterOption("Femmes", "category"),
                        FilterOption("Enfants", "category"),
                        FilterOption("Jeunes", "category"),
                    ]}/>
                    
                <Dropdown btnClass="btn btn-secondary" name="Prix" autoclose="outside"
                    elements={[
                        <div>
                            <label style={{margin: "1em"}}>Min</label>
                            <input type="text" size={3} maxLength={3}/>
                            {/* <hr /> */}
                            
                            <label style={{margin: "1em"}}>Max</label>
                            <input type="text" size={5} maxLength={5}/>
                        </div>
                    ]}
                />
                <Dropdown btnClass="btn btn-secondary" name="Type" autoclose="outside"
                    elements={[
                        
                        FilterOption("Tout", "type"),
                        FilterOption("Haut", "type"),
                        FilterOption("Bas", "type"),
                        FilterOption("Ensemble", "type"),
                        FilterOption("Sur-vetements", "type"),
                        FilterOption("Accessoire et autres", "type"),
                        FilterOption("Pieds", "type"),
                    ]}
                />
                <Dropdown btnClass="btn btn-secondary" name="Couleur" autoclose="outside"
                    elements={[
                        
                        FilterOption("Tout", "Couleur"),
                        FilterOption("Rouge", "Couleur"),
                        FilterOption("Vert", "Couleur"),
                        FilterOption("Bleu", "Couleur"),
                        FilterOption("Rose", "Couleur"),
                        FilterOption("Jaune", "Couleur"),
                        FilterOption("Cyan", "Couleur"),
                        FilterOption("Violet", "Couleur"),
                        FilterOption("Orange", "Couleur"),
                        FilterOption("Marron", "Couleur"),
                        FilterOption("Blanc", "Couleur"),
                        FilterOption("Noir", "Couleur"),
                    ]}
                />
                
                <Dropdown btnClass="btn btn-secondary" name="Taile" autoclose="outside"
                    elements={[
                        FilterOption("Tous", "Taile"),
                        FilterOption("XP", "Taile"),
                        FilterOption("P", "Taile"),
                        FilterOption("M", "Taile"),
                        FilterOption("G", "Taile"),
                        FilterOption("XG", "Taile"),
                    ]}
                />

                <button type="button" className="btn btn-primary">Filtrer</button>
            </div>

            <div className="items-display">
                {// js
                    produits.map((_num,index) => 
                        <div>

                            {/* <CatalogItemDisplay imageSrc="assets/catalogue/pantalon.jpg"/> */}
                            
                            {/* RAPPELE changer mettre ça dans une page propre*/}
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