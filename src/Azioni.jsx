function Azioni({ completati, onPulisci }) {
  return (
    <div id="azioni">
      {completati > 0 && (
        <button id="pulisci" onClick={onPulisci}>
          Elimina completati ({completati})
        </button>
      )}
    </div>
  )
}

export default Azioni