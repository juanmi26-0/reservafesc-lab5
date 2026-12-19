function TarjetaAula({ aula, seleccionada, onSeleccionar }) {
  return (
    <article className={`room-card${seleccionada ? ' room-card--selected' : ''}`}>
      <div className="room-card-heading">
        <div>
          <p className="room-code">{aula.id}</p>
          <h3>{aula.nombre}</h3>
        </div>
        <span
          className={`availability-badge ${
            aula.disponible ? 'availability-badge--available' : 'availability-badge--unavailable'
          }`}
        >
          {aula.disponible ? 'Disponible' : 'No disponible'}
        </span>
      </div>
      <p className="room-capacity">Capacidad: {aula.capacidad} personas</p>
      <button
        className="select-button"
        type="button"
        aria-pressed={seleccionada}
        onClick={() => onSeleccionar(aula.id)}
      >
        {seleccionada ? 'Aula seleccionada' : 'Seleccionar aula'}
      </button>
    </article>
  )
}

export default TarjetaAula
