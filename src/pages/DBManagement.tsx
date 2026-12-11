import { useNavigate } from "react-router-dom";
import type { User } from "../api/entities/User"
import { useEffect, useState } from "react";

import "./DBManagement.css"

import type { Product } from "../api/entities/Product";
import { usersRepository } from "../api/UsersRepository";
import { productsRepository } from "../api/ProductsRepository";
import { ModalTrigger } from "../components/ModalTrigger";
import { ModalAbstraction } from "../components/ModalAbstraction";
import { DBMProductEditiingModal } from "../components/DBMProductEditiingModal";
import { DBMProductDisplay } from "../components/DBMProductDisplay";
import { DBMUserDisplay } from "../components/DBMUserDisplay";
import { DBMProductAddingModal } from "../components/DBMProductAddingModal";
import { DBMUserAddingModal } from "../components/DBMUserAddingModal";



interface DBManagementProps {
    currentUser: User | undefined;
}

export function DBManagement(_props: DBManagementProps) {

    const  [users, setUsers] = useState<User[]>([]);
    const  [products, setProducts] = useState<Product[]>([]);
    
    
    const updateDiplays = ()=> {
        // products
        const productsPromise = productsRepository.getAllProducts();
        if (productsPromise !== undefined) {
            productsPromise.then((_products)=>{
                if (_products !== undefined){
                    setProducts(_products);
                }
            })
        }

        // users
        const usersPromise = usersRepository.getAllUsers();
        if (usersPromise !== undefined) {
            usersPromise.then((_users)=>{
                if (_users !== undefined){
                    setUsers(_users);
                }
            })
        }
    }

    useEffect(()=>{
        updateDiplays();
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
                <div  className="vertical-container"> 
                    <h3>Comptes</h3>

                    <div className="dbm-sup-actions">
                        <ModalTrigger id={"add-user"}
                            body={
                                "Ajouter un utilisateur"
                            }
                        />

                        <DBMUserAddingModal triggerId="add-user"
                            updateDisplays={updateDiplays}
                        />

                    </div>

                    {
                        users.map((user)=>
                        {
                            // console.log("user "+user.name+" is being displayed")
                            return (
                                <div key={user.id}>
                                    <DBMUserDisplay user={user}
                                        updateDisplays={updateDiplays}
                                    />

                                </div>
                            )
                        }
                            
                        )
                    }
                    
                    
                    {/*  */}

                </div>
                {/* products display */}
                <div className="vertical-container">
                    <h3>Produits</h3>
                    <div className="dbm-sup-actions">
                        
                        <ModalTrigger id="add-product" 
                            body={"ajouter un produit"}
                        />

                        <DBMProductAddingModal   triggerId="add-product"
                            updateDisplays={updateDiplays}
                        />

                    </div>
                    
                    {
                        products.map((product)=>
                            <div key={product.id}>
                                <DBMProductDisplay updateDisplays={updateDiplays} product={product} />
                            </div>
                        )
                    }

                </div>
            </div>
        </div>
    )
}