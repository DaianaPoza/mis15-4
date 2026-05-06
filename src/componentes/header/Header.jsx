import "./Header.css";
import portada from "../../assets/portada.png";
import musica from "../../assets/music/musica.mp3";
import { useRef, useState } from "react";
import { FiPlay, FiPause } from "react-icons/fi";

function Header() {
  const audioRef = useRef(null);
  const [sonando, setSonando] = useState(false);

  const toggleMusica = () => {
    if (!audioRef.current) return;

    if (sonando) {
      audioRef.current.pause();
      setSonando(false);
    } else {
      audioRef.current.play();
      setSonando(true);
    }
  };
  
  
  return (
    <header className="header">
      <audio ref={audioRef} src={musica} loop />
      <div
        className="header__card"
        style={{ backgroundImage: `url(${portada})` }}
      >
        <div className="header__overlay"></div>

        <button className="header__musicBtn" onClick={toggleMusica}>
          {sonando ? <FiPause /> : <FiPlay />}
        </button>

        <div className="header__contenido">
          <p className="header__subtitulo">Mis 15</p>
          <h1 className="header__titulo">Mayra</h1>

          <p className="header__frase">
            Una noche mágica <br />
            para brillar, soñar <br />
            y compartir
          </p>

          <span className="header__corazon">♡</span>
        </div>
      </div>
    </header>
  );
}

export default Header;


