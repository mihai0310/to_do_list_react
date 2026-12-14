import { useState, useEffect } from "react"
import Benvenuto from "./Benvenuto.jsx"
import FormTask from "./FormTask.jsx"
import ListaTask from "./ListaTask.jsx"
import Azioni from "./Azioni.jsx"

const CHIAVE = "todo-tasks"

// Legge i task salvati. Viene chiamata una sola volta, alla prima visualizzazione.
function caricaTasks() {
  const testo = localStorage.getItem(CHIAVE)
  if (testo === null) return []

  try {
    const dati = JSON.parse(testo)
    return Array.isArray(dati) ? dati : []
  } catch (errore) {
    console.error("Dati salvati non validi, riparto da zero:", errore.message)
    return []
  }
}

function App() {
  /* ---------- STATO ---------- */
  const [tasks, setTasks] = useState(caricaTasks)

  /* ---------- PERSISTENZA: ogni volta che tasks cambia, salva ---------- */
  useEffect(() => {
    localStorage.setItem(CHIAVE, JSON.stringify(tasks))
  }, [tasks])

  /* ---------- AZIONI ---------- */
  function addTask(title) {
    const pulito = title.trim()
    if (pulito === "") return
    setTasks([...tasks, { id: Date.now(), title: pulito, completed: false }])
  }

  function toggleTask(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id))
  }

  function deleteCompletati() {
    if (!confirm("Elimino tutti i task completati?")) return
    setTasks(tasks.filter(t => !t.completed))
  }

  /* ---------- VALORI CALCOLATI (non sono stato: si ricavano da tasks) ---------- */
  const totali = tasks.length
  const completati = tasks.filter(t => t.completed).length
  const daFare = tasks.filter(t => !t.completed).length

  let frase
  if (totali === 0) {
    frase = "Non hai task. Buona giornata."
  } else if (daFare === 0) {
    frase = "Fatto tutto. Complimenti."
  } else {
    frase = `Ti restano ${daFare} task su ${totali}.`
  }

  /* ---------- VIEW ---------- */
  return (
    <main>
      <h1>I miei task</h1>
      <Benvenuto />
      <FormTask onAggiungi={addTask} />
      <ListaTask tasks={tasks} onToggle={toggleTask} onElimina={deleteTask} />
      <Azioni completati={completati} onPulisci={deleteCompletati} />
      <p id="info">
        Totali: {totali} · Completati: {completati} · Da fare: {daFare}
      </p>
      <p id="messaggio">{frase}</p>
    </main>
  )
}

export default App