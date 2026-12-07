import { EsperoDB } from "esperodb";


const dataStructure: any = [
    {
        'users': [
            {   
                indexes: [   
                    { 'category': { unique: false } },
                ], 
                 
                primaryKey: '_id' 
            },
        ],
    },
];
const dbVersion: number = 1;


export const db = new EsperoDB("elegance-mode", dataStructure, dbVersion);

