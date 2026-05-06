import "./Vestimenta.css";
import { GiLargeDress } from "react-icons/gi";

function Vestimenta() {
  return (
    <section className="vestimenta15">
      <div className="vestimenta15__contenido">
        <h2 className="vestimenta15__titulo">Dress Code</h2>

        <div className="vestimenta15__corazon">♥</div>

        <div className="vestimenta15__icono">
          <GiLargeDress className="vestimenta15__iconoSvg" />
        </div>

        <h3 className="vestimenta15__estilo">Elegante</h3>

        <p className="vestimenta15__frase">Vestite para brillar</p>
      </div>
    </section>
  );
}

export default Vestimenta;




