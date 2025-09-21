import React from "react";
import { menuData } from "./data";
import "./App.css"; // Reutilizamos los mismos estilos

function Menu() {
  return (
    <main className="menu">
      {menuData.map((cat, idx) => (
        <Category key={idx} title={cat.title} items={cat.items} />
      ))}
    </main>
  );
}

function Category({ title, items }) {
  return (
    <section className="category">
      <h2>{title}</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default Menu;
