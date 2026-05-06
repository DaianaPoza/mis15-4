import Carousel from "react-bootstrap/Carousel";
import "./Carrusel.css";

import foto1 from "../../assets/carrusel/foto1.png";
import foto2 from "../../assets/carrusel/foto2.png";
import foto3 from "../../assets/carrusel/foto3.png";
import foto4 from "../../assets/carrusel/foto4.png";

function Carrusel() {
  const imagenes = [foto1, foto2, foto3, foto4];

  return (
    <section className="carrusel15">
     

      <div className="carrusel15__contenido">

        <Carousel fade interval={2800} className="carrusel15__carousel">
          {imagenes.map((foto, index) => (
            <Carousel.Item key={index}>
              <img
                src={foto}
                alt={`Foto ${index + 1}`}
                className="carrusel15__img"
              />
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

export default Carrusel;

