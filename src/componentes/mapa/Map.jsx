import "./Map.css";

function Map() {
  const lugar = "Yacht Club Puerto Madero";
  const direccion = "Yacht Club Puerto Madero";

  const mapaEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    direccion
  )}&output=embed`;

  const mapaLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    direccion
  )}`;

  return (
    <section className="map15">
      <div className="map15__stars"></div>
      <div className="map15__glow map15__glow--left"></div>
      <div className="map15__glow map15__glow--right"></div>

      <div className="map15__contenido">
        <h2 className="map15__titulo">Ubicación</h2>

        <div className="map15__decorador">✦</div>

        <div className="map15__iframeBox">
          <iframe
            src={mapaEmbed}
            title={`Ubicación de ${lugar}`}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <a
          href={mapaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="map15__boton"
        >
          Cómo llegar 📍
        </a>
      </div>
    </section>
  );
}

export default Map;


