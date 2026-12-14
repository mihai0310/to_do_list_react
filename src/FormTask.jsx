import { useState, useRef } from "react"

function FormTask({ onAggiungi }) {
  const [testo, setTesto] = useState("")
  const campo = useRef(null)

  function gestisciInvio(evento) {
    evento.preventDefault()
    onAggiungi(testo)
    setTesto("")
    campo.current.focus()
  }

  return (
    <form onSubmit={gestisciInvio}>
      <input
        type="text"
        ref={campo}
        placeholder="Scrivi qui un task..."
        autoComplete="off"
        value={testo}
        onChange={e => setTesto(e.target.value)}
      />
      <button type="submit">Aggiungi</button>
    </form>
  )
}

export default FormTask