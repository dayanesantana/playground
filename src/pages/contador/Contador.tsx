import { useState } from "react"

function Contador() {

  //lógica de uma função
  //hook useState - manipulan o estado do componente
  const [valor, setValor] = useState(0); //variável de estado

  function handleClick(){
    setValor(valor + 1)
  }
  return (

  <div>
    <h1>Componente Contador</h1>
    <p>O valor atual é: {valor}</p>
    <button onClick={handleClick}>Adicionar +1</button>
    </div>
  )
}

export default Contador