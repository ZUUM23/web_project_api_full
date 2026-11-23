
import { useState } from "react";
import "../../blocks/Register.css"
import { Link } from "react-router-dom";

function Register({onRegister}) {
 const [email , setEmail ] = useState("")
const [password , setPassword ] = useState("")

//   const  [isInfoTooltipOpen, setIsInfoTooltipOpen ]= useState(false)

// const [isSuccess, setIsSuccess]= useState(false)

  function handleSubscribe(evt) {
     evt.preventDefault()
     onRegister(email,password)

  }

    return ( 
       <section className="register">
        <form className="register__form" onSubmit={handleSubscribe}>
         <h2 className="register__title">Registrarse</h2>
          <input   className="register__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico"/>
            <input className="register__input register__input--password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="contraseña" />
            <button type="submit" className="register__button">Registrarse</button>
            <Link href=""to="/signin" className="register__regirter">¿Ya eres miembro? Inicia sesión aquí</Link>
        </form>
       </section>
     );
}

export default Register;