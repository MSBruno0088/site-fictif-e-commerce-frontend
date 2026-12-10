import React, { useEffect, useState } from "react"

import "./Catalogue.css"


import { Dropdown } from "../components/Dropdown"
import { CatalogItemDisplay } from "../components/CatalogItemDisplay";
import { Link } from "react-router-dom";
import { FilterDisplay, FiltersList, FilterState } from "../helpers/Filters";
import type { Product } from "../api/entities/Product";
import { productsRepository } from "../api/ProductsRepository";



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

}

// for reference
// useState = https://www.geeksforgeeks.org/reactjs/reactjs-usestate-hook/
// useEffect = https://www.w3schools.com/react/react_useeffect.asp
export function Catalogue(_props: CatalogueProps): React.JSX.Element {

    const [products, setProducts] = useState<Product[]>([]);

    useEffect(()=>{
        const result = productsRepository.getAllProducts();
        if (result !== undefined){
            result.then((_products)=>{
                if (_products !== undefined){
                    setProducts(_products);
                }
            })
        }
    },[]);

    // const produits: Array<number> = Array<number>(1,2,3,4,5);
    
    const categories: string[] = ["Homme", "Femme", "Enfants", "Jeunes"]; 
    const types = ["Haut", "Bas", "Ensemble", "Sur-vetements", "Accessoire et autres"];

    return (
        <div style={{padding: "1em"}}>
            <div className="filters-container">
                <Dropdown className="btn btn-secondary" name="Catégorie" autoclose="outside"
                    toggle={true}
                    elements={
                        [...FiltersList(categories, "category")]
                    }
                    />
                    
                <Dropdown className="btn btn-secondary" name="Prix" autoclose="outside"
                    toggle={true}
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
                <Dropdown className="btn btn-secondary" name="Type" autoclose="outside"
                    toggle={true}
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
                        

                        [...FiltersList(types,"type")]
                        
                    }
                />
                <Dropdown className="btn btn-secondary" name="Couleur" autoclose="outside"
                    toggle={true}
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
                
                <Dropdown className="btn btn-secondary" name="Taile" autoclose="outside"
                    toggle={true}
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
                {
                    products.map((product) => 
                        <div className="item-page-chager" key={product.id}>

                            <Link to={"/product-sheet/"+product.id} className="catalog-link">
                                
                                <CatalogItemDisplay name={product.name} 
                                    price={product.price} 
                                    supplier={product.brand}  
                                    imageSrc="assets/catalogue/pantalon.jpg"
                                />

                            </Link>
                        </div>
                    )
                }
            </div>

        </div>
    )
}