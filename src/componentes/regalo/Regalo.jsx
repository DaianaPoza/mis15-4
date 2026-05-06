import { useState } from "react";
import "./Regalo.css";
import { FiGift } from "react-icons/fi";

function Regalo() {
  const [verDatos, setVerDatos] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const alias = "MAYRA.15.FIESTA";

  const copiarAlias = async () => {
    try {
      await navigator.clipboard.writeText(alias);
      setCopiado(true);

      setTimeout(() => {
        setCopiado(false);
      }, 2000);
    } catch (error) {
      console.error("No se pudo copiar el alias", error);
    }
  };

  return (
    <section className="regalo15">
      <div className="regalo15__stars"></div>
      <div className="regalo15__glow regalo15__glow--left"></div>
      <div className="regalo15__glow regalo15__glow--right"></div>

      <div className="regalo15__contenido">
       

        <div className="regalo15__decorador">✦</div>

        <p className="regalo15__texto">
          Si querés acompañarme <br />
          con un detalle
        </p>

 

        <div className="regalo15__icono">
  <FiGift className="regalo15__iconoSvg" />
</div>

        <button
          type="button"
          className="regalo15__boton"
          onClick={() => setVerDatos(!verDatos)}
        >
          {verDatos ? "Ocultar datos" : "Ver datos"}
        </button>

        {verDatos && (
          <div className="regalo15__datos">
            <p>Alias</p>
            <strong>{alias}</strong>

            <button
              type="button"
              onClick={copiarAlias}
              className={`regalo15__copiar ${copiado ? "regalo15__copiar--ok" : ""}`}
            >
              {copiado ? "Copiado ✔" : "Copiar alias"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Regalo;
