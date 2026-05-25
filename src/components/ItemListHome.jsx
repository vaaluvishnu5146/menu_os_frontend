import React from "react";
import ItemHome from "../element/ItemHome";

export default function ItemListHome({ data = [] }) {
  return (
    <main className="menu-section">
      <h2 className="section-title">Popular Choices</h2>
      {data.map((_d, i) => (
        <ItemHome key={`${i}`} item={_d} />
      ))}
    </main>
  );
}
