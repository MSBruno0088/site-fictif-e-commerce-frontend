import { db } from "./database";
import type { User } from "./entities/User";

class UsersRepository {

    constructor() {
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
        
        let user: User | undefined; 
        const users = await this.getAllUsers();

        if (users !== undefined){

            users.map((_user)=>{
                if (_user.email === email && _user.password === password)
                {
                    user = _user;
                }
            })
        
        }

        return user;
    }
}

export const usersRepository = new UsersRepository();