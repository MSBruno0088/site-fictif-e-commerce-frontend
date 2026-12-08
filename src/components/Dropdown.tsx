import React from "react"

interface DropdownProps {
    
    id?:string,
    name?:string,
    elements?: Array<React.ReactNode>,
    autoclose?: string , // "outside", "inside", "true","false"
    className?: string,
    toggle?:boolean,
    onClick?: React.MouseEventHandler<HTMLButtonElement>,

} 

export function Dropdown(_props: DropdownProps) {
    let btnC: string = ""; 

    if (_props.className === undefined){
        btnC = "btn btn-primary dropdown-toggle"
    }
    else if (_props.toggle){
        btnC = _props.className + " dropdown-toggle";
    }
    else {
        btnC = _props.className;
    }


    return (
    
    <span className='dropdown' id={_props.id}>
        <div className="btn-group">
                
            <button className={btnC} data-bs-toggle='dropdown' 
                aria-expanded="false" 
                data-bs-auto-close={_props.autoclose}// important    
                onClick={_props.onClick}>
                {_props.name}
            </button>
            
            <ul className='dropdown-menu' aria-labelledby={_props.id + "-button"}>
                
                {
                    _props.elements && 
                    _props.elements?.map((_element, _index) => 
                            
                    <li key={_props.name + "-"+ _index} className='dropdown-item'>
                        {_element}
                    </li> 
                    )
                }


            </ul>
            
        </div>
    </span>

    )
}