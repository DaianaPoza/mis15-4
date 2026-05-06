
import { useEffect } from "react";
import './App.css';
import Header from './componentes/header/Header';
import CuentaRegresiva from "./componentes/cuentaregresiva/CuentaRegresiva";
import Fecha from "./componentes/fecha/Fecha";
import Map from "./componentes/mapa/Map";
import Vestimenta from "./componentes/vestimenta/Vestimenta";
import Carrusel from "./componentes/carrusel/Carrusel";
import Regalo from "./componentes/regalo/Regalo";
import Confirmacion from "./componentes/confirmacion/Confirmacion";
import Footer from "./componentes/footer/Footer";
import Reveal from "./componentes/reveal/Reveal";




function App() {
  return (
    <>
    <div className="body">
      <Header />
       <Reveal>
      <CuentaRegresiva /></Reveal>
      <Reveal>
      <Fecha /></Reveal>
     <Reveal>
      <Map /></Reveal>
     <Reveal>
      <Vestimenta /></Reveal>
      <Carrusel />
      <Reveal>
      <Regalo /></Reveal>
      <Reveal>
      <Confirmacion /></Reveal>
      <Reveal>
      <Footer /></Reveal>
       </div>
    </>
   
  );
}

export default App;
