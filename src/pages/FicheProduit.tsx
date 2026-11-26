
import './FicheProduit.css'
import { ImageContainer } from '../components/ImageContainer'

export function FicheProduit() {
    
    // examples
    let categories = ["Homme", "Femmme", "Jeunes", "Enfants"];
    let couleurs = ["rouge", "bleu", "jaune", "violet"];
    let tailes = ["très petit", "petit", "moyen", "très moyen", "grand", "très grand"]
    
    return (
        <span>
            <div className='fiche'>

                <ImageContainer maxHeight="20em" maxWidth='20em' src='assets/catalogue/pantalon.jpg'/>
            
            <span className='fiche-infos'>
                <p>Nom: {} </p>
                <p>Fourniseur: {} </p>
                <p>Categories: {categories.map((e)=>e+", ")}</p>
                <p>Couleurs: {couleurs.map((c, index)=>c+" ,")} </p>
                <p>Tailles:   </p>
                <p> {
                        tailes.map((t)=> <span style={{margin: "0.4em"}}>
                            
                            <input type="checkbox" onClick={()=>{/* toggle alguma coisa ai */}} className="btn-check" id={t} autoComplete="off"/>
                            <label className="btn btn-outline-primary" htmlFor={t}>{t}</label>

                        </span>)
                    }
                </p>
                    
            </span>
            </div>

        </span>
    ) 
}