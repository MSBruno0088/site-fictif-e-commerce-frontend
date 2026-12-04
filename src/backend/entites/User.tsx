


export class User {
    public id: number;
    public name: string;
    public email: string;
    public password: string;
    public type: string;    // "visitor", "client", "manager"  
    constructor(id: number, name: string, email: string,password: string, type: string) {
        this.id = id;   
        this.name = name;
        this.email = email;
        this.password = password;
        this.type = type;
    }
}