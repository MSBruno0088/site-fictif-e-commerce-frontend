import './Cart.css'

import { PanierItemDisplay } from '../components/CartItemDisplay'
import { Link } from 'react-router-dom';
import { useState } from 'react';

interface CartProps {

}

export function Cart( _props :CartProps) {

    const [totalPrice, setTotalPrice] = useState<number>(0); 

    // exemple
    const produits: Array<number> = Array<number>(1,2,3,4,5);

    
    
    return (
        <span className="Panier">
            <h2>Mon Panier</h2>
            <div className='panier-items-control'>
            
                <div className="form-check">
                    <input className="form-check-input" type="checkbox" value="" id="checkDefault"/>
                    <label className="form-check-label" htmlFor="checkDefault">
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
                    produits.map((_, index)=>
                        <PanierItemDisplay id={'a'} productId={index}/>
                    )
                }
            </div>

            

            
        </span>
    )
}

