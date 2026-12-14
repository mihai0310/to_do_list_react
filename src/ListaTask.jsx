import ItemTask from "./ItemTask"

function ListaTask({ tasks, onToggle, onElimina }) {
  return (
    <ul>
      {tasks.map(t => (
        <ItemTask
          key={t.id}
          task={t}
          onToggle={onToggle}
          onElimina={onElimina}
        />
      ))}
    </ul>
  )
}

export default ListaTask