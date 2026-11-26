import './CatalogItemDisplay.css'

import { ImageContainer } from "./ImageContainer";

interface CatalogItemDisplayProps {
    imageSrc?: string,
    name?: string,
    price?: string,
    supplier?: string   // fourniseur 
}

export function CatalogItemDisplay(_props: CatalogItemDisplayProps) {
    return (
        <div className="catalog-item-display" >
            <ImageContainer maxHeight='100%' maxWidth='100%' src={_props.imageSrc}/>
            
            <p id='item-name'>Nom: {_props.name}</p>
            <p>Prix: {_props.price}</p>
            <p>Fourniseur: {_props.supplier}</p>
                
        </div>
    )
}