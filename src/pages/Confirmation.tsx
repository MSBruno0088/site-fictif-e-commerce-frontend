import { Link } from "react-router-dom";
import "./Confirmation.css"

export function Confirmation() {

    const produits: Array<number> = Array<number>(1,2,3,4);

    return (
        <div className="Confirmation">
            <h3>Commande confimé</h3>
            
            
            <h3>Numéro de commande:</h3>
            <h3>{0xFFFFFFFF}</h3>

            <h3>total: 29.99</h3>
            
            <h3>Merci pour votre confience</h3>
            <Link to={"/"}>
                <button style={{padding: "1em"}} className="btn btn-primary">Retourner a l'accueil</button>
            </Link>
            
            
            
        </div>
    )
}


