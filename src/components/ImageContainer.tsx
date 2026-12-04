
import "./ImageContainer.css"

interface ImageContainerProps {
    src?: string,
    alt?: string,
    maxWidth?:string,
    maxHeight?: string
}

export function ImageContainer(_props: ImageContainerProps ) {
        
    return (
    <div className="image-container" style={{maxWidth: _props.maxWidth, maxHeight: _props.maxHeight}}>
        {_props.src !== undefined ? 
            <img className="image" src={_props.src} alt={_props.alt} /> : 
            <div className="no-image">no image provided</div>
        }
    </div>
    )
}