import React from "react";
import "./App.css";
import Menu from "./Menu";

function App() {
  return (
    <div className="menu-wrapper">
      <header className="header">
        <h1>Asadero El Tizón Llanero</h1>
      </header>

      {/* Aquí se renderiza el componente separado */}
      <Menu />

      <footer className="footer">
        <p> Bogotá – Colombia</p>
      </footer>
    </div>
  );
}

export default App;
