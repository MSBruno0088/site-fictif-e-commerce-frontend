import type { CSSProperties } from "react"

interface ModalTriggerProps {
    id:string,
    className?: string,
    style?: CSSProperties, // overrides the class
    body?:React.ReactNode

    OnClick?: React.MouseEventHandler<HTMLButtonElement> ,

}

export function ModalTrigger(_props: ModalTriggerProps) {
    let buttonClass = "";

    // button class
    if (_props.className === undefined)
        buttonClass = "btn btn-primary";
    else {
        buttonClass = _props.className;
    }

    /*
    
        <button type="button" style={_props.btnStyle} className={buttonClass} data-bs-toggle="modal" data-bs-target={"#" + _props.triggerId}>
        {_props.trigger}
        </button>
    */
    return (// TODO
        
        <button type="button" style={_props.style} className={buttonClass} 
            data-bs-toggle="modal" data-bs-target={"#" + _props.id} onClick={_props.OnClick}>
        {_props.body}
        </button>
    )
}