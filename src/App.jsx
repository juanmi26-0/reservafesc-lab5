import { useState } from 'react'
import { aulas } from './datos.js'
import TarjetaAula from './TarjetaAula.jsx'
import './App.css'

function App() {
  const [busqueda, setBusqueda] = useState('')
  const [nombreSolicitud, setNombreSolicitud] = useState('')
  const [aulaId, setAulaId] = useState('')
  const [cantidadAsistentes, setCantidadAsistentes] = useState('')
  const [feedback, setFeedback] = useState(null)

  const busquedaNormalizada = busqueda.trim().toLocaleLowerCase('es')
  const aulasFiltradas = aulas.filter((aula) =>
    aula.nombre.toLocaleLowerCase('es').includes(busquedaNormalizada),
  )
  const aulaSeleccionada = aulas.find((aula) => aula.id === aulaId)

  function seleccionarAula(id) {
    setAulaId(id)
    setFeedback(null)
  }

  function enviarSolicitud(event) {
    event.preventDefault()

    if (!nombreSolicitud.trim() || !aulaId || !cantidadAsistentes.trim()) {
      setFeedback({
        tipo: 'error',
        mensaje: 'Completa el nombre de la solicitud, el aula y la cantidad de asistentes.',
      })
      return
    }

    const aula = aulas.find((item) => item.id === aulaId)
    if (!aula) {
      setFeedback({ tipo: 'error', mensaje: 'Selecciona un aula válida.' })
      return
    }

    const asistentes = Number(cantidadAsistentes)
    if (!Number.isInteger(asistentes) || asistentes < 1) {
      setFeedback({
        tipo: 'error',
        mensaje: 'La cantidad de asistentes debe ser un número entero mayor que cero.',
      })
      return
    }

    if (!aula.disponible) {
      setFeedback({ tipo: 'error', mensaje: `${aula.nombre} no está disponible.` })
      return
    }

    if (asistentes > aula.capacidad) {
      setFeedback({
        tipo: 'error',
        mensaje: `La capacidad de ${aula.nombre} es de ${aula.capacidad} personas.`,
      })
      return
    }

    setFeedback({
      tipo: 'success',
      mensaje: `La solicitud "${nombreSolicitud.trim()}" es válida para ${aula.nombre}.`,
    })
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="ReservaFESC, inicio">
          <span className="brand-mark">FESC</span>
          <span>Reserva de aulas</span>
        </a>
        <span className="demo-label">Práctica académica · datos ficticios</span>
      </header>

      <main className="app-shell" id="inicio">
        <section className="page-intro" aria-labelledby="page-title">
          <p className="eyebrow">Laboratorio 5 · React</p>
          <h1 id="page-title">Encuentra tu aula</h1>
          <p>Consulta la capacidad y disponibilidad antes de enviar una solicitud.</p>
        </section>

        <div className="content-grid">
          <section className="catalog-panel" aria-labelledby="catalog-title">
            <div className="catalog-heading">
              <div>
                <h2 id="catalog-title">Aulas</h2>
                <p className="result-count" aria-live="polite">
                  {aulasFiltradas.length}{' '}
                  {aulasFiltradas.length === 1 ? 'aula encontrada' : 'aulas encontradas'}
                </p>
              </div>
              <label className="search-field">
                <span>Buscar por nombre</span>
                <input
                  type="search"
                  value={busqueda}
                  onChange={(event) => setBusqueda(event.target.value)}
                  placeholder="Ej. Sala Ágora"
                />
              </label>
            </div>

            {aulasFiltradas.length > 0 ? (
              <ul className="room-grid">
                {aulasFiltradas.map((aula) => (
                  <li key={aula.id}>
                    <TarjetaAula
                      aula={aula}
                      seleccionada={aula.id === aulaId}
                      onSeleccionar={seleccionarAula}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-message" role="status">
                No hay aulas que coincidan con “{busqueda.trim()}”.
              </p>
            )}
          </section>

          <section className="request-panel" aria-labelledby="request-title">
            <p className="eyebrow">Nueva solicitud</p>
            <h2 id="request-title">Revisa los datos</h2>
            <form onSubmit={enviarSolicitud} noValidate>
              <label className="form-field">
                <span>Nombre de la solicitud</span>
                <input
                  type="text"
                  value={nombreSolicitud}
                  onChange={(event) => {
                    setNombreSolicitud(event.target.value)
                    setFeedback(null)
                  }}
                  placeholder="Ej. Reunión de proyecto"
                />
              </label>

              <label className="form-field">
                <span>Aula</span>
                <select
                  value={aulaId}
                  onChange={(event) => seleccionarAula(event.target.value)}
                >
                  <option value="">Selecciona un aula</option>
                  {aulas.map((aula) => (
                    <option key={aula.id} value={aula.id}>
                      {aula.nombre} · {aula.id}
                    </option>
                  ))}
                </select>
                <small>
                  {aulaSeleccionada
                    ? `Capacidad máxima: ${aulaSeleccionada.capacidad} personas`
                    : 'Elige un aula para consultar su capacidad.'}
                </small>
              </label>

              <label className="form-field">
                <span>Cantidad de asistentes</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={cantidadAsistentes}
                  onChange={(event) => {
                    setCantidadAsistentes(event.target.value)
                    setFeedback(null)
                  }}
                  placeholder="Ej. 12"
                />
              </label>

              <button className="submit-button" type="submit">
                Validar solicitud
              </button>
              {feedback && (
                <p
                  className={`feedback feedback--${feedback.tipo}`}
                  role={feedback.tipo === 'error' ? 'alert' : 'status'}
                >
                  {feedback.mensaje}
                </p>
              )}
            </form>
          </section>
        </div>

        <footer className="site-footer">
          Disponibilidad y capacidades usadas solo con fines académicos.
        </footer>
      </main>
    </>
  )
}

export default App
