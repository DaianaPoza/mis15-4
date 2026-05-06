import "./Fecha.css";

function Fecha() {
  return (
    <section className="evento15">
      <div className="evento15__stars"></div>
      <div className="evento15__glow evento15__glow--left"></div>
      <div className="evento15__glow evento15__glow--right"></div>

      <div className="evento15__contenido">
        <h2 className="evento15__titulo">Datos del Evento</h2>

        <div className="evento15__decorador">✦</div>

        <div className="evento15__grid">
          
          {/* FECHA */}
          <div className="evento15__item">
            <p>Sábado</p>
            <p>10 de Octubre</p>
            <span>2026</span>
          </div>

          {/* HORA */}
          <div className="evento15__item evento15__item--border">
            <div className="evento15__icono">🕘</div>
            <p>21:00 hs</p>
          </div>

          {/* LUGAR */}
          <div className="evento15__item">
            <div className="evento15__icono">📍</div>
            <p>Salón YACHT club puerto madero</p>
            
          </div>

        </div>
      </div>
    </section>
  );
}

export default Fecha;