import React from "react"

import './Accueil.css'
import { CategorySelectArea } from "../components/CategorySelectArea"
import { Link } from "react-router-dom"



export function Accueil(): React.JSX.Element {
    return (
        <div className="Accueil">
            {/* presentation */}
            <div className="bienvenue">
                <h1>Bienvenues à ÉLÉGANCE MODE</h1>
                <img id="bienvenue-image" src="assets/accueil/royalanwar-man.jpg" className="rounded" alt="" />
            </div>
            
            {/* A REFAIRE */}
            {/* catalog-shortcuts */}
            {/* <div className="catalog-shortcuts">C àvy
                <h3>Où la mode gagne vie!</h3>
                <div style={{display: "flex", justifyContent: "center"}}>
                    <CategorySelectArea label="Enfants" imagePath="assets/accueil/enfants.jpg" />
                    <CategorySelectArea label="Hommes" imagePath="assets/accueil/homme.jpg" />
                    <CategorySelectArea label="Femmes" imagePath="assets/accueil/femme.jpg" />
                    <CategorySelectArea label="Jeunes" imagePath="assets/accueil/jeunes.jpg" />

                </div>
            </div> */}

            {/* catalog option */}
            <div className="catalog-option-container">
                <h3>Qualité et Authenticité</h3>
                
                <Link to={"/Catalogue"}>
                    <button className="btn btn-success btn-lg">Voir le Catalogue</button>
                </Link>
            </div>

            {/* elegance */}
            <div className="text-img-container">
                <h3>Élégance et confience</h3>
                <div className="img-container">

                    <img src="assets/accueil/confience.jpg" alt="" />
                </div>
            </div>

            
            {/* Beauté */}
            <div className="text-img-container">
                <div className="img-container">

                    <img src="assets/accueil/elegance.jpg" alt="" />
                </div>
                <h3>Bauté et sincérité</h3>
            </div>

            <h1 style={{margin: "1em"}}>
                 ÉLÉGANCE MODE, Élégance et Excellence
            </h1>

        </div>
    )
}

