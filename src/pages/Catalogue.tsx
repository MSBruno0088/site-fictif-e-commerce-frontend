import React from "react"

import "./Catalogue.css"


import { Dropdown } from "../components/Dropdown"
import { CatalogItemDisplay } from "../components/CatalogItemDisplay"
import { Link } from "react-router-dom";
import { ModalAbstration } from "../components/ModalAbstraction";
import { FicheProduit } from "./FicheProduit";

// pour lier le catalogue en filtrant des articles
// https://reactrouter.com/api/components/Link


interface CatalogueProps {

}

export function Catalogue(): React.JSX.Element {
    // avoir accès à tous les produits de la boutique

    const a: Array<number> = Array<number>(1,2,3,4,5);
    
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
                    a.map(() => 
                        <div>

                            {/* <CatalogItemDisplay imageSrc="assets/catalogue/pantalon.jpg"/> */}
                    
                            <ModalAbstration id="item-display-modal" btnClass="modal-fiche-trigger" size="large"
                                trigger={
                                    <CatalogItemDisplay imageSrc="assets/catalogue/pantalon.jpg"/>
                                }
                                header={<></>}
                                body={<FicheProduit/>}
                            />


                        </div>
                    )
                }
            </div>

        </div>
    )
}