import { useState } from "react"
import Home from "../home/Home"

function Login() {

  const [logado, setLogado] = useState(false)

  return (
    <>
      {logado ?
        (
          <Home 
            titulo="Componente Home"
            texto="Exibindo o componente home" 
          />
        )
        :
        (
          <div>
            <h2>Componente Login</h2>
            <button onClick={()=> setLogado(true)}>Entrar</button>
          </div>
        )
      }
    </>  
  )
}

export default Login