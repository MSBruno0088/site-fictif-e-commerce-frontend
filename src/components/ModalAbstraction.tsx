import type React from 'react'
import './ModalAbstraction.css'
import type { CSSProperties } from 'react'

interface ModalAbstrationProps {
    id: string,
    btnClass?: string,
    btnStyle?: CSSProperties, // overrides the class

    trigger?:React.ReactNode
    header?: React.ReactNode,
    body?: React.ReactNode,
    footer?: React.ReactNode,

    size?: string,      // "small", undefined = "normal", "large"

}
export function ModalAbstration(_props :ModalAbstrationProps) {
    let modalSize = "";  // modal-lg || modal-sm 
    let buttonClass = "";

    // modal size
    if (_props.size === "small")
        modalSize = "modal-sm";
    else if (_props.size === "large")
        modalSize = "modal-lg";

    // button class
    if (_props.btnClass === undefined)
        buttonClass = "btn btn-primary";
    else {
        buttonClass = _props.btnClass;
    }
    return (
        <span>

            <button type="button" style={_props.btnStyle} className={buttonClass} data-bs-toggle="modal" data-bs-target={"#" + _props.id}>
            {_props.trigger}
            </button>
            
            <div className="modal fade" id={_props.id} tabIndex={-1} 
                aria-labelledby={_props.id + "Label"} aria-hidden="true">

            <div className={"modal-dialog " + modalSize}>
                <div className="modal-content">
                <div className="modal-header">
                    {_props.header}
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>

                </div>
                <div className="modal-body">

                    {_props.body}

                </div>
                <div className="modal-footer">
                    {_props.footer}

                    {/* example of how to close with a button */}
                    {/* <button type="button" className="btn btn-secondary" 
                    data-bs-dismiss="modal">Close</button> */}

                </div>
                </div>
            </div>
            </div>

        </span>
    )
}