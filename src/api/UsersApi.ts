import { db } from "./database";
import type { User } from "./entities/User";

class UsersApi {

    constructor() {
        this.createUser( 
            {name: "Bruno", email: "blablabla@gmail.com", password: "abcdef"}
        );
        this.createUser(
            {name: "Elio Mosca", email: "blobloblo@gmail.com", password: "colonizarMarte"}
        );

    }
    public async createUser(user: User) {

        try {
            await db.addData("users", user );

            // await db.addData("users", {"password": password } );
        }
        catch (e) {
            console.log(e);
        }
    }

    
    public async updateUser(user: User) {

        try {
            await db.updateData("users", user );
             
        }
        catch (e) {
            console.log(e);
        }
    }

    public async getUser(id: number) {

        try {
            return await db.getData("users", id);    
        }
        catch (e) {
            console.log(e);
        }
    }

    public async getAllUsers() {

        try {
            return await db.getAllData("users");
             
        }
        catch (e) {
            console.log(e);
        }
    }

    public async deleteUser(id:number) {

        try {
            await db.deleteData("users", id );
             
        }
        catch (e) {
            console.log(e);
        }
    }
}


export const usersApi = new UsersApi();
