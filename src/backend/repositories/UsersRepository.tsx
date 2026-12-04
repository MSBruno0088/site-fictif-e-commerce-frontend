import { User } from "../entites/User";

// RAPPELE, C'EST UNE SIMULATION

export class UsersRepository {
         
    private users: Map<number,User> = new Map<number,User>();
    private idCount: number = 1;    // 0 == invalide 
    public invalidUser: User = new User(0,"invalid user","","","");

    constructor() {
        this.createUser("kakashi hatake", "kakashi@konoha.com", "kakashi","manager");
        this.createUser("naruto usumaki", "naruto@konoha.com", "naruto","client");
        this.createUser("sasuke uchiha", "sasuke@konoha.com", "sasuke" ,"client");
        this.createUser("sakura haruno", "sakura@konoha.com", "sakura","client");

    }

    // create
    public createUser(name: string, email: string, password: string, type: string) {
        // type = "visitor" | "client" | "manager"  
        let user = new User(this.idCount, name, email, password,type);
        this.users.set(this.idCount, user);
        this.idCount += 1;  // le seul endroit où ça doit être modifié
        
        return this.copy(user);
    }

    
    private copy(user :User) {
        return new User(user.id, user.name, user.email, user.password, user.type)
    }
    public getById(id: number): User | undefined  { 
        // system layer
        // if (!Number.isInteger(id)){
        //     throw new Error("invalid id: le numéro n'est pas entier");
        // }
        // if (id <= 0) {
        //     throw new Error("invalid id: numero est mineur que zero");
        // }
        // // 
        const user = this.users.get(id);  // User | undefined
        if (user !== undefined)
            return this.copy(user);
        else return this.invalidUser;
    }
    
    // les references sont les originales, les objet ne sont pas copiés
    public getAll(): User[] {
        const copy = [];

        this.users.forEach((user)=> {
            copy.push(this.copy(user))
        })
        return [...this.users.values()] 
    }
    
    // update
    public update(id: number, user: User)
    {
        if (!this.users.has(id)) {
            return undefined;
        }
        this.users.set(id, user);
        return user;
    }
    
    // delete
    public delete(id: number) {
        if (!this.users.has(id)) 
            return undefined;
        const old = this.users.get(id);
        
        this.users.set(id, this.invalidUser);

        return old;
    }
}   

