import { Link } from "react-router-dom";
import "./Commande.css"

export function Commande() {

    
    // exemple
    const produits: Array<number> = Array<number>(1,2,3,4);

    return (
        <div className="Commande">
            <div className="button-container">
                <Link to={"/panier"}>
                    <button className="btn btn-outline-secondary">Revenir au panier</button>
                </Link>
            </div>
            
            <hr />
            <div className="commande-container">
                <div className="user-data">
                    
                    <p>Nom:</p>
                    <p>Email:</p>
                    <p>Addresse:</p>
                
                    <input type="text" size={30}maxLength={30} placeholder="numero, nom, code postal, ville " aria-label="addresse" />
                
                    <p>Methode de payment:</p>
                    <div className="options-de-payment" style={{display: "flex",gap: "1em"}}>
                        
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="radioDefault" id="radioVirement" checked/>
                            <label className="form-check-label" htmlFor="radioVirement">
                                Virement bancaire
                            </label>
                        </div>
                        
                        <div className="form-check">
                            <input className="form-check-input" type="radio" name="radioDefault" id="radioCarte"/>
                            <label className="form-check-label" htmlFor="radioCarte">
                                Carte bancaire
                            </label>
                        </div>
                    
                    </div>
                    <input type="text" size={30} maxLength={30} placeholder="IBAN" />
                    
                </div>

                <div className="resume">
                    <h2 style={{justifySelf: "center"}}>Résumé</h2>
                    
                    <div style={{fontSize: "1..4em",display: "flex", justifyContent: "space-between"}}>
                        <p>Nom</p>
                        <p>Prix</p>
                    </div>
                    {/* foreach protuit selectioné */}
                    {
                        produits.map((_, index)=>
                                    
                            <div className="item-resume">
                                <p>id-{index}</p> {/*nom */}
                                <p>prix de id-{index}</p> {/*prix*/}
                            </div>
                        )
                    }
                    <div className="prix">
                        <p>Total: 29.99</p>
                        <button className="btn btn-success">Payer</button>

                    </div>
                </div>
            </div>
            
        </div>
    )
}