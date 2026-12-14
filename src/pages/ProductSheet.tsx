
import './ProductSheet.css'
import { ImageContainer } from '../components/ImageContainer'
import { CatalogItemDisplay } from '../components/CatalogItemDisplay';
import { Link,  useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Product } from '../api/entities/Product';
import { productsRepository } from '../api/ProductsRepository';
import type { User } from '../api/entities/User';
import { usersRepository } from '../api/UsersRepository';

interface ProductSheetProps {
    currentUser: User | undefined;
}

// https://fireship.dev/react-router-url-parameters

export function ProductSheet(_props: ProductSheetProps) {

    const [product, setProduct] = useState<Product | undefined>();

    const { productId } = useParams();
    
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
    const pId = productId !== undefined ? Number(productId) : 0;    
    

    useEffect(()=>{
        console.log("id: "+pId );

        const result = productsRepository.getProduct(pId);
        if (result !== undefined){
            
            result.then((_product)=>{
                if (_product !== undefined){
                    setProduct(_product);
                    console.log("product found!");
                }
                else {
                    console.log("product is undefined");
                }
            })
        }
        else {
            console.log("result of request product by id is undefined");
        }

    },[]);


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
                    <p>Nom: {product?.name} </p>
                    <p>Fourniseur: {product?.brand} </p>
                    <p>Categories: {categories.map((e)=>e+", ")}</p>
                    <p>Couleurs: {couleurs.map((c)=>c+" ,")} </p>
                    <p>Tailles:   </p>
                    <p> {
                            tailes.map((taile, index)=> 
                            <span style={{margin: "0.4em"}} key={index}>
                                
                                <input type="checkbox" onClick={()=>{}} className="btn-check" id={taile} autoComplete="off"/>
                                <label className="btn btn-outline-primary" htmlFor={taile}>{taile}</label>

                            </span>)
                        }
                    </p>

                    <p>Discription: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis, ab repellendus, ea quaerat id laboriosam fugiat eos autem placeat, illo nemo. Unde praesentium repellat nesciunt autem ut et corrupti quasi?</p>

                    <p style={{fontSize:"1.6em"}}>Prix: {product?.price} </p>

                    <div>
                        <button  style={{justifyContent: "end"}} className='btn btn-danger'
                            onClick={()=>{

                                
                                if (product === undefined){
                                    console.error("ERROR: product is undefined what the hell!!!")
                                    return;
                                }
                                if (_props.currentUser === undefined) {
                                    console.error("ERROR: user is undefined what the fuck!!!!");
                                    return;
                                }
                                if (_props.currentUser.cart === undefined) {
                                    console.error("ERROR: user cart is undefined what the hack!!!!");
                                    return;
                                }
                                

                                let productAlreadyExists = false;
                                _props.currentUser.cart.map((cartProductId)=> {
                                    
                                    if (cartProductId === undefined) return;

                                    if (cartProductId === product?.id) {
                                        productAlreadyExists = true;
                                    }
                                });

                                if (!productAlreadyExists && product.id !== undefined) {
                                    
                                    _props.currentUser.cart.push(product.id);
                                    console.log("product added! id: "+product.id);
                                }
                                else {
                                    console.log("product already exists");
                                }
                                usersRepository.updateUser(_props.currentUser);
                                
                            }}
                        >
                            Ajouter au panier
                        </button>
                    </div>
            
                </span>
            </div>

            <h3>Produits que vous pouriez aimer</h3>
            <span style={{display: "flex"}} >

                {
                    produits.map((_num, index) =>
                        
                        <Link to={"/product-sheet/"+index} style={
                            {textDecoration: "none",color: "black",}
                            }
                            key={index}
                        >
                            
                            <CatalogItemDisplay name={"id-"+index} imageSrc="/assets/catalogue/pantalon.jpg"/>
                            
                        </Link>
                    )
                }
            </span>

        </div>
    ) 
}