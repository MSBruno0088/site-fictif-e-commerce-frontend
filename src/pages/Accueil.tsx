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
                <img id="bienvenue-image" src="assets/royalanwar-man.jpg" className="rounded" alt="" />
            </div>
            
            {/* catalog-shortcuts */}
            <div className="catalog-shortcuts">
                <h3>Où la mode gagne vie!</h3>
                <div style={{display: "flex", justifyContent: "center"}}>
                    <CategorySelectArea label="Enfants" imagePath="assets/enfants.jpg" />
                    <CategorySelectArea label="Hommes" imagePath="assets/homme.jpg" />
                    <CategorySelectArea label="Femmes" imagePath="assets/femme.jpg" />
                    <CategorySelectArea label="Jeunes" imagePath="assets/jeunes.jpg" />

                </div>
            </div>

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

                    <img src="assets/confience.jpg" alt="" />
                </div>
            </div>

            
            {/* Beauté */}
            <div className="text-img-container">
                <div className="img-container">

                    <img src="assets/elegance.jpg" alt="" />
                </div>
                <h3>Bauté et sincérité</h3>
            </div>

            <h1 style={{margin: "1em"}}>
                 ÉLÉGANCE MODE, Élégance et Excellence
            </h1>

            {/* modal trigger */}
            <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#MyModal"
            >
                Modal
            </button>

            {/* modal */}
            <div
                className="modal"
                id="MyModal"
                tabIndex={-1}
                aria-labelledby="modal-title"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title" id="modal-title">
                                TEST
                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            />
                        </div>

                        <div className="modal-body">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            </div>



        </div>
    )
}

