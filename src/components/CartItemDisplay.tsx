import { ImageContainer } from "./ImageContainer"
import "./CartItemDisplay.css"
import type { Product } from "../api/entities/Product"
import { useState } from "react";

interface PanierItemDisplay {
    product: Product;
    checked: boolean;
    checkedIndex: number;
    checkedOnChange: (checkedIndex: number, newValue: boolean)=>void;
}

export function PanierItemDisplay(_props: PanierItemDisplay) {

    const [checked, setChecked] = useState<boolean>(false);

    let id = "cart-display-"+_props.product.name+"-"+_props.product.id;


    return (

        <div className='panier-items-container' id={id}>
            <input type="checkbox" className="form-class-input" id={"check"+id} style={{fontSize: "1.6em"}} 
                checked={_props.checked}  
                onChange={(e)=>{

                    _props.checkedOnChange(_props.checkedIndex, e.target.checked);
                    console.log(_props.product.name+"'s"+" new value: "+e.target.checked);
                }}
            />
            
            <ImageContainer src='assets/catalogue/pantalon.jpg'
                maxHeight='10em'
                maxWidth='12em'
            />
        
            <div className="panier-item-discription" id={"discription"+id}>
                <p>Nom: {_props.product.name+ "-"+_props.product.id}</p>
                <p>Fourniseur: {_props.product.brand}</p>
                <p>Couleur: {}</p>
                <p>Taile: {}</p>
                <p>Quantité: {}</p>
                <p>Prix: {_props.product.price}</p>
            </div>

        </div>
    )
}