import { useState } from "react"
import { Link } from "react-router-dom"
import "../../blocks/Login.css"
function Login({onLogin}) {
   const [email , setEmail ] = useState("")
  const [password , setPassword ] = useState("")

 async function handleSubmit(e){
  e.preventDefault()
 if (!email || !password) return;

    await onLogin(email, password);
    setEmail("");
    setPassword("");
  }

    return ( 
       <section className="login">
        <form className="login__form" onSubmit={handleSubmit}>
         <h2 className="login__title">iniciar sesion</h2>
          <input   className="login__input" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico"/>
            <input className="login__input login__input--password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="contraseña" />
            <button type="submit" className="login__button">iniciar sesion</button>
            <Link href="" to="/signup" className="login__regirter">¿aun no eres miembro? registrate</Link>
        </form>
       </section>
     );
}

export default Login;