import React, { useEffect, useState } from "react"

import "./Catalogue.css"


import { Dropdown } from "../components/Dropdown"
import { CatalogItemDisplay } from "../components/CatalogItemDisplay";
import { Link } from "react-router-dom";
import { FilterOption, FiltersDisplay, FilterState } from "../components/Filters";



// pour lier le catalogue en filtrant des articles
// https://reactrouter.com/api/components/Link



/*
Hauts : T-shirt, chemise, polo, pull, débardeur, body, bustier, crop top. ⁠
Bas : Pantalon (jean, chino, costume), short, jupe, bermuda. ⁠
Ensemble : Robe, combinaison, salopette, kimono, peignoir, pyjama. ⁠
Sur-vêtements : Manteau, doudoune, blouson, veste, trench, parka, cape. ⁠
Accessoires et autres : Chaussures, chapeaux, écharpes, sous-vêtements. ⁠
*/

interface CatalogueProps {
    currentUserId: number,
}

// for reference
// useState = https://www.geeksforgeeks.org/reactjs/reactjs-usestate-hook/
// useEffect = https://www.w3schools.com/react/react_useeffect.asp
export function Catalogue(_props: CatalogueProps): React.JSX.Element {

    // exemple
    const produits: Array<number> = Array<number>(1,2,3,4,5);
    
    const categories: string[] = ["Homme", "Femme", "Enfants", "Jeunes"]; 
    const types = ["Haut", "Bas", "Ensemble", "Sur-vetements", "Accessoire et autres"];

    return (
        <div style={{padding: "1em"}}>
            <div className="filters-container">
                <Dropdown btnClass="btn btn-secondary" name="Catégorie" autoclose="outside"
                    elements={
                        [...FiltersDisplay(categories, "category")]
                    }
                    />
                    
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
                    elements={
                        // [
                        
                        //     <FilterOption name="Tout" idPrefix="type"/>,
                        //     <FilterOption name="Haut" idPrefix="type"/>,
                        //     <FilterOption name="Bas" idPrefix="type"/>,
                        //     <FilterOption name="Ensemble" idPrefix="type"/>,
                        //     <FilterOption name="Sur-vetements" idPrefix="type"/>,
                        //     <FilterOption name="Accessoire et autres" idPrefix="type"/>,
                        //     <FilterOption name="Pieds" idPrefix="type"/>,
                        // ]
                        

                        [...FiltersDisplay(types,"type")]
                        
                    }
                />
                <Dropdown btnClass="btn btn-secondary" name="Couleur" autoclose="outside"
                    elements={[
                        
                        // FilterOption("Tout", "Couleur"),
                        // FilterOption("Rouge", "Couleur"),
                        // FilterOption("Vert", "Couleur"),
                        // FilterOption("Bleu", "Couleur"),
                        // FilterOption("Rose", "Couleur"),
                        // FilterOption("Jaune", "Couleur"),
                        // FilterOption("Cyan", "Couleur"),
                        // FilterOption("Violet", "Couleur"),
                        // FilterOption("Orange", "Couleur"),
                        // FilterOption("Marron", "Couleur"),
                        // FilterOption("Blanc", "Couleur"),
                        // FilterOption("Noir", "Couleur"),
                    ]}
                />
                
                <Dropdown btnClass="btn btn-secondary" name="Taile" autoclose="outside"
                    elements={[
                        // FilterOption("Tous", "Taile"),
                        // FilterOption("XP", "Taile"),
                        // FilterOption("P", "Taile"),
                        // FilterOption("M", "Taile"),
                        // FilterOption("G", "Taile"),
                        // FilterOption("XG", "Taile"),
                    ]}
                />

                <button type="button" className="btn btn-primary">Filtrer</button>
            </div>

            <div className="items-display">
                {// js
                    produits.map((_num,index) => 
                        <div className="item-page-chager">

                            <Link to={"/product-sheet/"+index} className="catalog-link">
                                
                                <CatalogItemDisplay name={"id-"+index} imageSrc="assets/catalogue/pantalon.jpg"/>

                            </Link>
                        </div>
                    )
                }
            </div>

        </div>
    )
}