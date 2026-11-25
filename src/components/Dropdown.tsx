import React from "react"

interface DropdownProps {
    
    id?:string,
    name?:string,
    elements?: Array<React.ReactNode>,
    autoclose?: string , // "outside", "inside", "true","false"
} 

export function Dropdown(_props: DropdownProps) {
    

    return (
    
    <span className='dropdown' id={_props.id}>
        <div className="btn-group">
                
            <button className="btn btn-primary dropdown-toggle" data-bs-toggle='dropdown' 
                aria-expanded="false" 
                data-bs-auto-close={_props.autoclose}// important    
                onClick={()=>{}}>
                {_props.name}
            </button>
            
            <ul className='dropdown-menu' aria-labelledby='dropdownMenuButton1'>
                
                {
                    _props.elements && 
                    _props.elements?.map((_element, _index) => 
                            
                    <li className='dropdown-item'>
                        {_element}
                    </li> 
                    )
                }


            </ul>
            
        </div>
    </span>

    )
}