import { useReducer } from "react";
import { User } from "../entites/User";
import { UsersRepository } from "../repositories/UsersRepository";

export class UsersAccountService {

    usersRepository: UsersRepository = new UsersRepository();

    private validateUserName(name: string) {
        // TODO
        // name whatever
    }
    
    private validateUserEmail(email: string) {
        // TODO
        // email has to have '@'
        // 1 email = 1 user
        // users can't share the same email 
    }

    private validateUserPassword(password: string) {
        // TODO
        // passworkd at least 8 characters

    }


    
    public createUser(name: string, email:string, password: string) {
        // validade everything, 
        this.validateUserName(name);
        this.validateUserEmail(email);
        this.validateUserPassword(password);


        const user = this.usersRepository.createUser(name,email, password, "client")
        
        return user;
    }


    public getUserById(id: number): User {

        const user = this.usersRepository.getById(id);
        if (user === undefined)
            return this.usersRepository.invalidUser;

        return user;
    }

    public getAll(): User[] {
        return this.usersRepository.getAll();
    }


    public updateUser(id: number, name?: string, email?: string, password?: string) {
        
        // returns a copy
        const user = this.getUserById(id);
        
        if (user.id === 0)// id 0 = invalid user
            return user;    // this might change

        if (name !== undefined) {
            this.validateUserName(name);
            user.name = name;
        }

        if (email !== undefined) {
            this.validateUserEmail(email);
            user.email = email;
        }

        if (password !== undefined) {
            this.validateUserPassword(password);
            user.password = password;
        }

        this.usersRepository.update(id, user);
        
        return user;
    }

    public delete(id: number) {
        const user = this.getUserById(id);
        this.usersRepository.delete(id);

        return user;
    }

    


}

