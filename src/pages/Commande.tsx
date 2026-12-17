import { Link, useNavigate } from "react-router-dom";
import "./Commande.css"
import type { User } from "../api/entities/User";       
import { useEffect, useState } from "react";
import type { Product } from "../api/entities/Product";
import { productsRepository } from "../api/ProductsRepository";
import { usersRepository } from "../api/UsersRepository";

interface CommandeProps {
    currentUser?: User;
    productIdList?: number[];
}


export function Commande(_props: CommandeProps) {

    const navigate = useNavigate();
    
    const [addresse, setAddresse] = useState<string>("");
    const [iban, setIban] = useState<string>("");
    
    const [productsToOrder, setProductsToOrder] = useState<Product[]>([]);
    const [totalPrice, setTotalPrice] = useState<number>(0);

    const [status, setStatus] = useState<string[]>(["", ""])


    function validateAppState() {
        if (_props.currentUser === undefined) {
            console.log("user is undefined");
            navigate("/login");
            return false;
        }

        if (_props.productIdList === undefined) {
            console.log("list of products to order is undefined");
            navigate("/panier");
            return false;
        }

        return true;
        
    }
    
    function loadProductsToOrder() {
        let temp: Product[] = [];

        if (_props.productIdList === undefined)
            return;
        productsRepository.getAllProducts().then((products)=>{
            products?.forEach((_product)=>{
                _props.productIdList?.forEach((_pId)=>{
                    if (_product.id === _pId) {
                        temp.push(_product);
                    }
                });

            });

            setProductsToOrder(temp);
            console.log(temp);
        });

    }

    
    function calculatePrice() {
        
        let price = 0;
        
        productsToOrder.forEach((_product, _index)=>{
            price += _product.price;
        });

        setTotalPrice(price);
    }

    useEffect(()=>{
        if (!validateAppState()) {
            return;
        }
        loadProductsToOrder();

    }, []);

    useEffect(()=>{
        calculatePrice();
        if (_props.currentUser === undefined) {
            navigate("/login");
        }
    });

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
                    
                    <p>Nom: {_props.currentUser?.name} </p>
                    <p>Email: {_props.currentUser?.email}</p>
                    
                    <div>
                        <label>Addresse:</label>
                    </div>

                    <input type="text" size={30}maxLength={30} placeholder="numero, nom, code postal, ville " aria-label="addresse" 
                        value={addresse}
                        onChange={(e)=>setAddresse(e.target.value)}
                    />
                
                    <p>Méthode de paiement:</p>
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
                    <input type="text" size={30} maxLength={30} placeholder="IBAN" 
                        value={iban}
                        onChange={(e)=>setIban(e.target.value)}
                    />
                    
                </div>

                <div className="resume">
                    <h2 style={{justifySelf: "center"}}>Résumé</h2>
                    
                    <div style={{fontSize: "1..4em",display: "flex", justifyContent: "space-between"}}>
                        <p>Nom</p>
                        <p>Prix</p>
                    </div>
                    {/* foreach protuit selectioné */}
                    {
                        productsToOrder !== undefined &&
                        productsToOrder.map((_product, _index)=>
                                    
                            <div className="item-resume">
                                <p>{_product.name}-{_index}</p> {/*nom */}
                                <p>prix: {_product.price}</p> {/*prix*/}
                            </div>
                        )
                    }
                    <div className="prix">
                        <p>Total: {totalPrice}</p>
                        <button className="btn btn-success"
                            onClick={()=>{
                                setTimeout(()=>{
                                    setStatus(['red', ""]);
                                }, 1500)

                                if (addresse.length <= 5) {
                                    setStatus(["red", "le votre adresse est trop court, 6 caractères minimum"]);
                                    return;
                                }
                                if (iban.length <= 5) {
                                    setStatus(["red", "le votre iban est trop court"]);
                                    return;                                    
                                }

                                let intIban = Number.parseInt(iban);
                                console.log("iban: "+intIban);
                                if (!Number.isInteger(intIban)) {
                                    setStatus(["red", "le votre iban n'est pas valide, il faut un chiffre"]);
                                    return;
                                }

                                productsToOrder.map((_product)=>{
                                    if (_product.quantityAvailable > 0) {
                                        _product.quantityAvailable -= 1;

                                        productsRepository.updateProduct(_product);
                                    }
                                    else {
                                        return;
                                    }
                                    
                                    // Remove product from user's cart
                                    if (_props.currentUser ===  undefined)
                                        return;
                                    if (_props.currentUser.cart === undefined)
                                        return;
                                    
                                    let updatedCart = _props.currentUser.cart.filter((_pId)=>{
                                        if (_pId === _product.id)
                                            return false;

                                        return true;
                                    });

                                    _props.currentUser.cart = updatedCart;  
                                    usersRepository.updateUser(_props.currentUser);

                                
                                });

                                

                                navigate("/confirmation/"+totalPrice);

                            }}
                        >
                            Payer
                        </button>

                    </div>
                </div>
            </div>

            <div style={{color: status[0]}}>
                {status[1]}
            </div>
            
        </div>
    )
}