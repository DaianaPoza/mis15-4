import { useEffect, useState } from "react";
import "./CuentaRegresiva.css";

function CuentaRegresiva() {
  const fechaEvento = new Date("2026-08-10T21:00:00").getTime();

  const calcularTiempo = () => {
    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {
      return { dias: "00", horas: "00", minutos: "00", segundos: "00" };
    }

    return {
      dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
      horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
      minutos: Math.floor((diferencia / (1000 * 60)) % 60),
      segundos: Math.floor((diferencia / 1000) % 60),
    };
  };

  const [tiempo, setTiempo] = useState(calcularTiempo());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempo());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const datos = [
    { valor: tiempo.dias, texto: "Días" },
    { valor: tiempo.horas, texto: "Horas" },
    { valor: tiempo.minutos, texto: "Minutos" },
    { valor: tiempo.segundos, texto: "Segundos" },
  ];

  return (
    <section className="cuenta15">
      <div className="cuenta15__stars"></div>
      <div className="cuenta15__glow cuenta15__glow--left"></div>
      <div className="cuenta15__glow cuenta15__glow--right"></div>

      <div className="cuenta15__contenido">
        <h2 className="cuenta15__titulo">Faltan</h2>

        <div className="cuenta15__grid">
          {datos.map((item) => (
            <div className="cuenta15__item" key={item.texto}>
              <div className="cuenta15__circulo">
                <span>{String(item.valor).padStart(2, "0")}</span>
                <i></i>
              </div>
              <p>{item.texto}</p>
            </div>
          ))}
        </div>

        <p className="cuenta15__frase">
          Para vivir una noche inolvidable
        </p>

        <div className="cuenta15__corazon">♡</div>
      </div>
    </section>
  );
}

export default CuentaRegresiva;

