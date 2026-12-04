
import './ProductSheet.css'
import { ImageContainer } from '../components/ImageContainer'
import { CatalogItemDisplay } from '../components/CatalogItemDisplay';
import { Link, ScrollRestoration, useParams } from 'react-router-dom';

// interface ProductSheetProps {

// }

// https://fireship.dev/react-router-url-parameters

export function ProductSheet() {

    // avoir acces aux produits necessaire
    const { productId } = useParams();
    
    // examples
    let categories = ["Homme", "Femmme", "Jeunes", "Enfants"];
    let couleurs = ["rouge", "bleu", "jaune", "violet"];
    let tailes = ["XS", "S", "M", "L", "XL",]
    
    // produits du meme fourniseur par exemple 
    const produits: Array<number> = Array<number>(1,2,3);

    return (
        <div className='ProductSheet'>
            

            <div className='fiche'>
            <ImageContainer alt='abcd' maxHeight="20em" maxWidth='20em' src="/assets/catalogue/pantalon.jpg"/>
            
            
                <span className='fiche-infos'>
                    <p>Nom: {"id-"+productId} </p>
                    <p>Fourniseur: {} </p>
                    <p>Categories: {categories.map((e)=>e+", ")}</p>
                    <p>Couleurs: {couleurs.map((c)=>c+" ,")} </p>
                    <p>Tailles:   </p>
                    <p> {
                            tailes.map((taile)=> 
                            <span style={{margin: "0.4em"}}>
                                
                                <input type="checkbox" onClick={()=>{}} className="btn-check" id={taile} autoComplete="off"/>
                                <label className="btn btn-outline-primary" htmlFor={taile}>{taile}</label>

                            </span>)
                        }
                    </p>

                    <p>Discription: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis, ab repellendus, ea quaerat id laboriosam fugiat eos autem placeat, illo nemo. Unde praesentium repellat nesciunt autem ut et corrupti quasi?</p>
                    

                    <p style={{fontSize:"1.6em"}}>Prix: {} </p>

                    <div>
                        <button onClick={()=>{}} style={{justifyContent: "end"}} className='btn btn-danger'>Ajouter au panier</button>
                    </div>
            
                </span>
            </div>

            <h3>Produits que vous pouriez aimer</h3>
            <span style={{display: "flex"}} >

                {
                    produits.map((_num, index) =>
                        
                        <Link to={"/product-sheet/"+index} style={
                            {textDecoration: "none",color: "black",}
                            }>
                            
                            <CatalogItemDisplay name={"id-"+index} imageSrc="/assets/catalogue/pantalon.jpg"/>
                            
                        </Link>
                    )
                }
            </span>
                

        </div>
    ) 
}