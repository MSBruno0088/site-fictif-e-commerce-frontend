


export interface User {
    id?:number,
    name: string,
    email: string,
    password: string,
    role: string,       // "none" ,"client", "manager"

    cart: number[];     // a list of productIds
}

/*
    controller -> service -> repository -> entity
*/

// export class User {
//     public id: number = 0;
//     public name: string;
//     public email: string;
//     public password: string;
//     constructor(name:string, email: string, password: string ) {
//         this.name = name;
//         this.email = email;
//         this.password = password;
//     }
// }