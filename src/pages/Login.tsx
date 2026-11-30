import "./Login.css"

export function Login() {
    return (
        <div className="">
            <h3>Login</h3>
            <div className="form-login">
                <p>Email:</p>
                <input type="text" placeholder="moi@exemple.com" />
                <p>Mot de passe</p>
                <input type="text" placeholder="**********" />
                

            </div>
        </div>
    )
}