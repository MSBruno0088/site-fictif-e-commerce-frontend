import type { Product } from "./entities/Product";
import { db } from "./database";

class ProductsRepository {

    constructor() {
    }

    
    public async createProduct(product: Product) {

        try {
            
            await db.addData("products", product );
            console.log("product succesffully added");
        }
        catch (e) {
            console.error("faild to add product: "+product+" error: "+e);
        }
    }

    
    public async updateProduct(product: Product) {

        try {
            await db.updateData("products", product );
                
        }
        catch (e) {
            console.log(e);
        }
    }

    public async getProduct(id: number) {

        try {
            return await db.getData("products", id) as Promise<Product>;    
        }
        catch (e) {
            console.log(e);
        }

        
    }

    public async getAllProducts() {
        
        try {
            return await db.getAllData("products") as Product[];
                
        }
        catch (e) {
            console.log(e);
        }
    }

    public async deleteProduct(id:number) {

        try {
            await db.deleteData("products", id );
                
        }
        catch (e) {
            console.log(e);
        }
    }

}


export const productsRepository = new ProductsRepository();