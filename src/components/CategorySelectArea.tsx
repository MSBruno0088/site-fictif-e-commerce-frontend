

import './CategorySelectArea.css';

interface CategorySelectAreaProps{
    imagePath?: string,
    label?: string
}

export function CategorySelectArea({imagePath, label}: CategorySelectAreaProps) {

    return (
        <div>
            <div className='image-container'>
            {imagePath && <img className="image" src={imagePath} alt={label}/>};
            <h2>{label}</h2>
            </div>
        </div>
    )
}