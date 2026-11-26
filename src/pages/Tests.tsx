
import { Dropdown } from "../components/Dropdown"
import { ModalAbstration } from "../components/ModalAbstraction"

export function Tests() {
    return (
        <div style={{padding: "2em"}}>

            <Dropdown name="test" autoclose="outside" elements={[
                <span>a</span>,
                <span>b</span>,
                <span>b</span>,
            ]}/>
                {/* checkboxes exemple*/}
          
            <div className="btn-group-vertical" role="group" aria-label="Basic checkbox toggle button group">
                <Dropdown name='checkboxes' elements={[
                <div>
                    <input type="checkbox" className="btn-check" id="btncheck1" autoComplete="off"/>
                    <label className="btn btn-outline-primary" htmlFor="btncheck1">Checkbox 1</label>
                </div>,
                <div>
                    <input type="checkbox" className="btn-check" id="btncheck2" autoComplete="off"/>
                    <label className="btn btn-outline-primary" htmlFor="btncheck2">Checkbox 2</label>
                </div>,
                
                <div>
                    <input type="checkbox" className="btn-check" id="btncheck3" autoComplete="off"/>
                    <label className="btn btn-outline-primary" htmlFor="btncheck3">Checkbox 3</label>
                </div>
                ]}/>
            </div>

            
            {/* modal */}
            {/* https://getbootstrap.com/docs/5.0/components/modal/ */}
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
            Launch demo modal
            </button>

            <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title" id="exampleModalLabel">Modal title</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                    ...
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-primary">Save changes</button>
                </div>
                </div>
            </div>
            </div>

            
            <ModalAbstration id="myModal" btnClass="btn btn-secondary"
                trigger={<>Modal Abstraction</>}
                header={<>header</>}
                body={<>body</>}
                footer={<>
                    <button type="button" className="btn btn-secondary"
                            data-bs-dismiss="modal">
                                FECHAAAA
                    </button>   
                </>}
            />

            <div>
                <p style={{textAlign: "center"}}>abc</p>
            </div>

        </div>
    )
}