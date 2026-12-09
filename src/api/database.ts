import { EsperoDB } from "esperodb";


const dataStructure: any = [
    {
        'users': [
            {   
                indexes: [], 
                 
                primaryKey: 'id' 
            },
        ],
    },
    {
        
        'products': [
            {
                indexes: [],
                primaryKey: 'id'
            }
        ]
    }
];
const dbVersion: number = 1;


export const db = new EsperoDB("elegance-mode", dataStructure, dbVersion);

