import "./Footer.css";

function Footer() {
  return (
    <footer className="footer15">
      <div className="footer15__stars"></div>
      <div className="footer15__glow footer15__glow--left"></div>
      <div className="footer15__glow footer15__glow--right"></div>

      <div className="footer15__contenido">
        <h2 className="footer15__titulo">Te espero...</h2>

        <div className="footer15__decorador">
          <span></span>
          <small>♥</small>
          <span></span>
        </div>

        <p className="footer15__texto">
          Para compartir una <br />
          noche llena <br />
          de magia, música y recuerdos <br />
          inolvidables.
        </p>

        <p className="footer15__firma">¡No faltes!</p>
      </div>
    </footer>
  );
}

export default Footer;


