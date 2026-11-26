
import "./ImageContainer.css"

interface ImageContainerProps {
    src?: string,
    maxWidth?:string,
    maxHeight?: string
}

export function ImageContainer(_props: ImageContainerProps ) {
        
    return (
    <span className="image-container" style={{maxWidth: _props.maxWidth, maxHeight: _props.maxHeight}}>
        {_props.src !== undefined ? 
            <img className="image" src={_props.src} alt="" /> : 
            <div className="no-image">no image provided</div>
        }
    </span>
    )
}