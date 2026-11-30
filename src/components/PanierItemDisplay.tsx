import { ImageContainer } from "./ImageContainer"
import "./PanierItemDisplay.css"

interface PanierItemDisplay {
    id: string,
    productId?: number,
}

export function PanierItemDisplay(_props: PanierItemDisplay) {
    // avoir acces aux produits dans le panier
    return (

        <div className='panier-items-container'>
            <input type="checkbox" className="form-class-input" id="check" style={{fontSize: "1.6em"}} />
            
            <ImageContainer src='assets/catalogue/pantalon.jpg'
                maxHeight='10em'
                maxWidth='12em'
            />
        
            <div className="panier-item-discription">
                <p>Nom: {"id-"+_props.productId}</p>
                <p>Fourniseur: {}</p>
                <p>Couleur: {}</p>
                <p>Taile: {}</p>
                <p>Quantité: {}</p>
                <p>Prix: {}</p>
            </div>

        </div>
    )
}