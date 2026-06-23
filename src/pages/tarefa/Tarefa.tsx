import { useEffect, useState } from "react"

function Tarefa() {
const [tarefa, setTarefa] = useState('')
const [completo, setCompleto] = useState(false)

//useEffect
useEffect(() => {
  if(completo){
    setTarefa("Tarefa finalizada com sucesso!")
  }
}, [completo])

  return (
    <div>
      <div>
            <h2>Componente Tarefa</h2>
            <h3>{tarefa}</h3>
            <p>Conclua a tarefa</p>
            <button onClick={() => setCompleto(true)}>Concluir Tarefa</button>
        </div>
    </div>
  )
}

export default Tarefa