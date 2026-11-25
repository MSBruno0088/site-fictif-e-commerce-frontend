import { Link } from "react-router-dom";


export function NotFound() {
    return (
        <div>
            <h2>Page non trouvé</h2>
            <Link to={"/"}>
                <button className="btn btn-success">Revenir à l'accueil</button>
            </Link>
        </div>
    )
}