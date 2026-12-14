function ItemTask({ task, onToggle, onElimina }) {
  return (
    <li
      className={task.completed ? "fatto" : ""}
      onClick={() => onToggle(task.id)}
    >
      <span className="titolo">{task.title}</span>
      <button
        className="elimina"
        onClick={evento => {
          evento.stopPropagation()   // altrimenti il clic arriva anche al <li> e fa il toggle
          onElimina(task.id)
        }}
      >
        ×
      </button>
    </li>
  )
}

export default ItemTask