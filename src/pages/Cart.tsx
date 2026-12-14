import './Cart.css'

import { PanierItemDisplay } from '../components/CartItemDisplay'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { User } from '../api/entities/User';
import type { Product } from '../api/entities/Product';
import { productsRepository } from '../api/ProductsRepository';

interface CartProps {
    currentUser: User | undefined;

}

export function Cart( _props :CartProps) {

    const [totalPrice, setTotalPrice] = useState<number>(0);

    // products at users cart
    const [products, setProducts] = useState<Product[]>([]);
    const [checkedProductsState, setCheckedProductsState] = useState<boolean[]>([]);

    const handleCheckedOnChange = (checkedIndex: number, newValue: boolean)=>{
        var temp = [...checkedProductsState];

        temp.map((_value, _index)=>{
            if (checkedIndex === _index) {
                _value = newValue;
            }
        });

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
                console.error("ERROR: failed to query products");
                return;
            }
            
            let temp: Product[] = [];
            
            _products.map((_product)=>{
                if (_product === undefined || _props.currentUser === undefined)
                    return;

                _props.currentUser.cart.map((cartProductId)=>{
                    if (_product.id === cartProductId) {
                        temp.push(_product);
                    }
                })
            });

            setProducts(temp);
        })
        console.log("cart inittialized!");
    }
    // console.log("length: "+products.length);

    useEffect(()=>{
        loadCartProducts();
    },[]);

    
    return (
        <span className="Panier">
            <h2>Mon Panier</h2>
            <div className='panier-items-control'>
            
                <div className="form-check">
                    <input className="form-check-input" type="checkbox" value="" id="selectAll"
                        onChange={(e)=>{
                            let temp = checkedProductsState.map(()=> e.target.checked)
                            setCheckedProductsState(temp);
                            console.log(temp);
                        }}
                    />
                    <label className="form-check-label" htmlFor="selectAll">
                        Select all
                    </label>
                </div>
            
                <div className='delete-option'>
                    <button className='btn btn-danger'>Delete</button>
                </div>

                <p>Total: {totalPrice}</p>
                <Link to="/commande">
                    <button id='commande-button' className='btn btn-primary'>Commander</button>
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

