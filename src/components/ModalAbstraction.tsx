import type React from 'react'
import './ModalAbstraction.css'
import type { CSSProperties } from 'react'

interface ModalAbstrationProps {
    triggerId: string,

    header?: React.ReactNode,
    body?: React.ReactNode,
    footer?: React.ReactNode,

    size?: string,      // "small", undefined = "normal", "large" "extra-large"

}
export function ModalAbstration(_props :ModalAbstrationProps) {
    let modalSize = "";  // modal-lg || modal-sm 

    // modal size
    if (_props.size === "small")
        modalSize = "modal-sm";
    else if (_props.size === "large")
        modalSize = "modal-lg";
    else if (_props.size == "extra-large")
        modalSize = "modal-xl"
    else if (_props.size == "extra-extra-large")
        modalSize = "modal-xxl"


    return (
        <span>
            <div className="modal fade" id={_props.triggerId} tabIndex={-1} 
                aria-labelledby={_props.triggerId + "Label"} aria-hidden="true">

            <div className={"modal-dialog " + modalSize+ " modal-dialog-scrollable"}>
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