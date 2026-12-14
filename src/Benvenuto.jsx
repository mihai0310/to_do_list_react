import { useState } from "react"

const CHIAVE_NOME = "todo-nome"

function Benvenuto() {
  const [nome, setNome] = useState(() => localStorage.getItem(CHIAVE_NOME) ?? "")
  const [bozza, setBozza] = useState("")

  function salvaNome() {
    const valore = bozza.trim()
    if (valore === "") return
    localStorage.setItem(CHIAVE_NOME, valore)
    setNome(valore)
  }

  return (
    <div id="benvenuto">
      {nome ? (
        <p>Bentornato, {nome}</p>
      ) : (
        <>
          <input
            type="text"
            placeholder="Come ti chiami?"
            autoComplete="off"
            value={bozza}
            onChange={e => setBozza(e.target.value)}
          />
          <button onClick={salvaNome}>Salva</button>
        </>
      )}
    </div>
  )
}

export default Benvenuto