import { User } from "../entites/User";

// RAPPELE, C'EST UNE SIMULATION

export class UsersRepository {
         
    private users: Map<number,User> = new Map<number,User>();
    private idCount: number = 1;    // 0 == invalide 
    public invalidUser: User = new User(0,"","","");

    constructor() {
        // this.createUser("kakashi hatake", "kakashi@konoha.com", "manager");
        // this.createUser("naruto usumaki", "naruto@konoha.com", "client");
        // this.createUser("sasuke uchiha", "sasuke@konoha.fr", "client");
        // this.createUser("sakura haruno", "sakura@konoha.fr", "client");

    }

    // create
    public createUser(name: string, email: string, type: string) {
        let user = new User(this.idCount, name, email, type);
        this.users.set(this.idCount, user);
        this.idCount += 1;  // le seul endroit où ça doit être modifié
        
        return user;
    }

    // read
    public getById(id: number): User | undefined  {
        if (!Number.isInteger(id)){
            throw new Error("invalid id: le numéro n'est pas entier");
        }
        if (id <= 0) {
            throw new Error("invalid id: numero est mineur que zero");
        }
        return this.users.get(id);
    }
    
    // les references sont les originales, les objet ne sont pas copiés
    public getAll(): Array<User> {
        return [...this.users.values()] 
    }
    // update
    public update(id: number, user: User)
    {
        let _user = this.users.get(id);
        _user = user;
        return _user;
    }
    
    // delete
    public delete(id: number) {
        let user = this.getById(id);
        if (user === undefined) 
            return this.invalidUser;

        user.id = 0;

        return user;
    }
}   

