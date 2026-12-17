import { Link, useParams } from "react-router-dom";
import "./Confirmation.css"
import { useEffect, useState } from "react";

export function Confirmation() {


    const [price, setPrice] = useState<number>(0);

    const {totalPrice} = useParams();

    useEffect(()=>{
        if (totalPrice !== undefined)
            setPrice(Number.parseFloat(totalPrice));
    }, []);
    return (
        <div className="Confirmation">
            <h3>Commande confirmée</h3>
            
            
            <h3>Numéro de commande:</h3>
            <h3>{Math.floor(100000 + Math.random()*900000)}</h3>

            <h3>total: {price}</h3>
            
            <h3>Merci pour votre confiance</h3>
            <Link to={"/"}>
                <button style={{padding: "1em"}} className="btn btn-primary">Retourner a l'accueil</button>
            </Link>
            
            
            
        </div>
    )
}


