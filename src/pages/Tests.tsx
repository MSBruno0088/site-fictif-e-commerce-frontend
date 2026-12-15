    
import { Dropdown } from "../components/Dropdown"
import { ModalAbstraction } from "../components/ModalAbstraction"
import { ModalTrigger } from "../components/ModalTrigger"
import { ImageContainer } from "../components/ImageContainer"
import type { User } from "../api/entities/User"
import { useEffect, useState } from "react"
import { usersRepository } from "../api/UsersRepository"
import type { Product } from "../api/entities/Product"
import { productsRepository } from "../api/ProductsRepository"

interface TestsProps {
}

export function Tests(_props: TestsProps) {

    const [users, setUsers] = useState<User[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    
    useEffect(()=>{
        const result  = usersRepository.getAllUsers();
        if (result !== undefined ) {
            result.then((users)=>{
                if (users !== undefined)
                {
                    setUsers(users);
                    // users.map(...)
                }
            })
        } 
    }, []);

    useEffect(()=>{
        const result = productsRepository.getAllProducts();
        if (result !== undefined) {
            result.then((products)=>{
                if (products !== undefined){
                    setProducts(products);
                }
            });
        }

    },[]);

    
    return (
        <div style={{padding: "2em"}}>

            <Dropdown name="test" autoclose="outside" elements={[
                <span>a</span>,
                <span>b</span>,
                <span>b</span>,
            ]}/>


            {/* BUTTON checkboxes exemple*/}
            <div className="btn-group-vertical" role="group" aria-label="Basic checkbox toggle button group">
                <Dropdown autoclose="outside" name='checkboxes' elements={[
                    <div>
                        <input type="checkbox" className="btn-check" id="btncheck1" autoComplete="off"/>
                        <label className="btn btn-outline-primary" htmlFor="btncheck1">Checkbox 1</label>
                    </div>,
                    <div>
                        <input type="checkbox" className="btn-check" id="btncheck2" autoComplete="off"/>
                        <label className="btn btn-outline-primary" htmlFor="btncheck2">Checkbox 2</label>
                    </div>,
                    
                    <div>
                        <input type="checkbox" className="btn-check" id="btncheck3" autoComplete="off"/>
                        <label className="btn btn-outline-primary" htmlFor="btncheck3">Checkbox 3</label>
                    </div>
                ]}/>
            </div>

            
            {/* modal */}
            {/* https://getbootstrap.com/docs/5.0/components/modal/ */}
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
            Launch demo modal
            </button>

            <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalLabel">Modal title</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                    ...
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-primary">Save changes</button>
                </div>
                </div>
            </div>
            </div>

            <ModalTrigger id="myModal" 
                className="btn btn-secondary"
                body={<>Modal abstraction</>}
            />
            
            <ModalAbstraction triggerId="myModal"
                
                header={<>header</>}
                body={<>body</>}
                footer={<>
                    <button type="button"  className="btn btn-secondary"
                            data-bs-dismiss="modal">
                                FECHAAAA
                    </button>   
                </>}
            />

            <div>
                <p style={{textAlign: "center"}}>abc</p>
            </div>
            
            {/* CHECKBOX */}
            <div className="form-check">
                <input className="form-check-input" type="checkbox" value="" id="checkDefault"/>
                <label className="form-check-label" htmlFor="checkDefault">
                    Default checkbox
                </label>
            </div>

            {/* IMAGE CONTAINER  */}
            <ImageContainer alt="obc"    maxWidth="20em"  src="assets/catalogue/pantalon.jpg"/>


            <div style={{display: "flex", justifyContent: "space-evenly"}}>
                
                <div style={{display: "flex", flexDirection: "column"}}>
                    
                    <div>comptes:</div>
            
                    {

                        users.map((user, index)=>
                            <div key={index}>
                                <hr />
                                {user.id !== undefined && <div>id: {user.id}</div>}
                                <div>nom: {user.name}</div>
                                <div>email: {user.email}</div>
                                <div>mot de passe: {user.password}</div>
                                <div>role: {user.role}</div>
                            </div>    
                        )
                    }
                </div>
                <div style={{display: "flex", flexDirection: "column"}}>
                    <div>produits</div>
                    
                    {
                        products.map((product, index)=> (
                            <div key={index}>
                                <hr />
                                {product.id !== undefined && <div>id: {product.id} </div>} 
                                
                                <div>nom: {product.name} </div>
                                <div>marque: {product.price} </div>
                                <div>prix: {product.price} </div>
                            </div>
                        ))
                    }

                </div>
                

            </div>

            

            

        </div>
    )
}