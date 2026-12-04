import type { User } from "../entites/User";
import { UsersAccountService } from "../services/UsersAccountService";


class UsersController {
    /**
     * CRUD
     * create 
     * read
     * update
     * delete
     */
    userAccountService: UsersAccountService = new UsersAccountService();

    public createUser(name: string, email: string, password: string){
        return this.userAccountService.createUser(name, email, password);
    }
    public getUserById(id: number): User {
        return this.userAccountService.getUserById(id);
    }
    
    public getAll(): User[] {
        return this.userAccountService.getAll();
    }
    public updateUser(id: number, name?: string, email?: string, password?: string) {
        return this.userAccountService.updateUser(id, name, email, password);
    }
    public delete(id: number) {
        return this.userAccountService.delete(id);
    }

    public login(email:string, password: string) {
        // todo
    }
}


export const usersController = new UsersController();