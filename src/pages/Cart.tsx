import './Cart.css'

import { PanierItemDisplay } from '../components/CartItemDisplay'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { User } from '../api/entities/User';
import type { Product } from '../api/entities/Product';
import { productsRepository } from '../api/ProductsRepository';
import { usersRepository } from '../api/UsersRepository';

interface CartProps {
    currentUser: User | undefined;
    setProductsToOrder: (list: number[])=>void;
}

export function Cart( _props :CartProps) {

    const [totalPrice, setTotalPrice] = useState<number>(0);

    // products at users cart
    const [products, setProducts] = useState<Product[]>([]);
    const [checkedProductsState, setCheckedProductsState] = useState<boolean[]>([]);


    const handleCheckedOnChange = (checkedIndex: number, newValue: boolean)=>{
        var temp = [...checkedProductsState];
        temp[checkedIndex] = newValue;
        setCheckedProductsState(temp);
    }

    function loadCartProducts() {
        console.log("products: "+products);
        
        if (_props.currentUser === undefined) {
            console.error("ERROR: current user is not valid");
            return;
        }

        productsRepository.getAllProducts().then((_products)=>{
            
            if (_products === undefined) {
                console.error("ERROR: failed to get products");
                return;
            }
            
            let temp: Product[] = [];
            
            _products.map((_product)=>{
                if (_props.currentUser === undefined)
                    return;

                
                _props.currentUser.cart.map((cartProductId)=>{

                    if (_product.id === cartProductId && _product.quantityAvailable > 0) {
                        temp.push(_product);
                    }
                });
            });

            // initialise
            setCheckedProductsState(
                temp.map(()=>false)
            );

            setProducts(temp);
        })
        console.log("cart inittialized!");
    }

    function calculatePrice() {
        let price = 0;
        
        checkedProductsState.map((_value, _index)=>{
            if (_value === true) {
                price += products[_index].price;
            }
        })

        setTotalPrice(price);
    }

    // runs once
    useEffect(()=>{
        loadCartProducts();

    },[]);

    // runs infinitly
    useEffect(()=>{
        calculatePrice();
    });

    return (
        <span className="Panier">
            <h2>Mon Panier</h2>
            <div className='panier-items-control'>
            
                <div className="form-check">
                    {/* SELECT ALL BUTTON */}
                    <input className="form-check-input" type="checkbox" value="" id="selectAll"
                        onChange={(e)=>{
                            let temp = checkedProductsState.map(()=> e.target.checked)
                            setCheckedProductsState(temp);
                            console.log(temp);
                        }}
                    />
                    <label className="form-check-label" htmlFor="selectAll">
                        Tout sélectionner
                    </label>
                </div>
            
                <div className='delete-option'>
                    {/* DELTE BUTTON */}
                    <button className='btn btn-danger'
                        onClick={()=>{    
                            if (_props.currentUser === undefined) {
                                console.log("user is undefined, nothing has been deleted");
                                return;
                            }

                            let idsToDelete: number[] = [];

                            checkedProductsState.map((_value, _index)=>{
                                if (_value === true && products[_index] !== undefined) {
                                    idsToDelete.push(products[_index].id!);
                                }
                            })

                            let tempCart = _props.currentUser.cart.filter((_cartProductId)=>{
                                if (idsToDelete.includes(_cartProductId)) {
                                    return false;
                                }

                                return true;
                            });

                            _props.currentUser.cart = tempCart;

                            usersRepository.updateUser(_props.currentUser);

                            // reload the products
                            loadCartProducts();
                        }}
                    >
                        Supprimer
                    </button>
                </div>

                <p>Total: {totalPrice.toFixed(2)}</p>
                
                {/* COMMAND BUTTON */}
                <Link to="/commande">
                    <button id='commande-button' className='btn btn-primary'
                        onClick={()=>{
                            let productsToOrder: number[] = [];
                            checkedProductsState.map((_value, _index)=>{
                                if (_value === true) {
                                    if (products !== undefined)
                                        productsToOrder.push(products[_index].id!);
                                }
                            })

                            _props.setProductsToOrder(productsToOrder);
                        }}
                    >
                    
                        Commander
                    </button>
                </Link>
            </div>

            <div style={{display: "flex",flexDirection: "column",gap: "1em"}} onClick={()=>{}} className='form-check'>

                {
                    products.map((product, index)=> {
                        return (
                            <PanierItemDisplay key={"cart-display-key-"+product.name+"-"+product.id}
                                product={product} 
                                checked={checkedProductsState[index]}
                                checkedIndex={index} 
                                checkedOnChange={handleCheckedOnChange}
                            />
                        )
                    })
                }
            </div>


        </span>
    )
}

