import { db } from "../database";
import type { User } from "../entities/User";

class UsersApi {

    constructor() {
        // this.createUser(
        //     {name: "kakashi", email: "kakashi@konoha.com", password: "kakashi", role: "manager"}
        // );
        // this.createUser(
        //     {name: "naruto", email: "naruto@konoha.com", password: "naruto", role: "client"}
        // );
        // this.createUser(
        //     {name: "sasuke", email: "sasuke@konoha.com", password: "sasuke", role: "client"}
        // );
        // this.createUser(
        //     {name: "sakura", email: "sakura@konoha.com", password: "sakura", role: "client"}
        // );
    }

    public async createUser(user: User) {

        try {
            await db.addData("users", user );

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
            return await db.getData("users", id) as Promise<User>;    
        }
        catch (e) {
            console.log(e);
        }

        // return undefined;
    }

    public async getAllUsers() {
        
        try {
            return await db.getAllData("users") as User[];
             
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

    public async login(email:string, password:string) {
        
        //          user    id
        let tuple: [User | undefined, number | undefined] = [undefined, undefined];

        const users = await this.getAllUsers();

        if (users !== undefined){

            users.map((user, id)=>{
                if (user.email === email && user.password === password)
                {
                    tuple = [user, id];
                }
            })
        
        }

        return tuple;
    }
}

export const usersApi = new UsersApi();