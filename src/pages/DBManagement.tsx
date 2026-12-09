import { useNavigate } from "react-router-dom";
import type { User } from "../api/entities/User"
import { use, useEffect, useState } from "react";

import "./DBManagement.css"
import type { Product } from "../api/entities/Product";
import { usersApi } from "../api/UsersApi";
import { productsApi } from "../api/ProductsApi";

interface DBManagementProps {
    currentUser: User | undefined;
}

export function DBManagement(_props: DBManagementProps) {

    const  [users, setUsers] = useState<User[]>([]);
    const  [products, setProducts] = useState<Product[]>([]);
    
    useEffect(()=>{
        const result = usersApi.getAllUsers();
        if (result !== undefined) {
            result.then((_users)=>{
                if (_users !== undefined){
                    setUsers(_users);
                }
            })
        }
    }, []);

    
    useEffect(()=>{
        const result = productsApi.getAllProducts();
        if (result !== undefined) {
            result.then((_products)=>{
                if (_products !== undefined){
                    setProducts(_products);
                }
            })
        }
    }, []);

    
    const navigate = useNavigate();

    let isValidUser = false;
    if (_props.currentUser !== undefined) 
        isValidUser = true;
    

    // useEffect(()=>{
    //     if (!isValidUser){
    //         console.log("INVALID USER! user is undefined");
    //         navigate("/");
    //     }
    //     if (_props.currentUser?.role !== "manager"){
    //         console.log("INVALID USER! your are not a manager");
    //         navigate("/");
    //     }
    // },[]);
    
    return (
        <div className="DBManagement">
            
            <div style={{display: "flex", justifyContent: "space-evenly"}}>
                
                {/* users display */}
                <div> 
                    <h3>Comptes</h3>
                    {/* foreach user */}
                    <div>
                        <div className="user-display">
                            <div className="users-info">
                                <div>id: {} </div>
                                <div>nom: {} </div>
                                <div>email: {} </div>
                                <div>role: {} </div>
                            </div>
                            <div className="users-actions">
                                <button className="btn btn-primary btn-sm">modifier</button>
                                <button className="btn btn-danger btn-sm">supprimer</button>
                            </div>

                        </div>
                    </div>
                    {/*  */}

                </div>
                {/* products display */}
                <div className="vertical-container">
                    <h3>Produits</h3>

                </div>
            </div>
        </div>
    )
}