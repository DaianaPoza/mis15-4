import "./Confirmacion.css";
import { FiMail } from "react-icons/fi";

function Confirmacion() {
  const formularioGoogle =
    "https://docs.google.com/forms/d/e/1FAIpQLSe6k4iCCzDrO0QEVOpaip4uLtEr5zHjfuUBrCYXmSUdsz8UYw/viewform?usp=publish-editor";

  return (
    <section className="confirmacion15">
      <div className="confirmacion15__stars"></div>
      <div className="confirmacion15__glow confirmacion15__glow--left"></div>
      <div className="confirmacion15__glow confirmacion15__glow--right"></div>

      <div className="confirmacion15__contenido">
        <h2 className="confirmacion15__titulo">
          Confirmá tu asistencia
        </h2>

        <div className="confirmacion15__decorador">
          <span></span>
          <small>♥</small>
          <span></span>
        </div>

        <p className="confirmacion15__texto">
          Nos encantaría que seas parte <br />
          de esta noche especial
        </p>

        <div className="confirmacion15__icono">
          <FiMail className="confirmacion15__iconoSvg" />
        </div>

        <a
          href={formularioGoogle}
          target="_blank"
          rel="noopener noreferrer"
          className="confirmacion15__boton"
        >
          Confirmar asistencia
        </a>
      </div>
    </section>
  );
}

export default Confirmacion;

