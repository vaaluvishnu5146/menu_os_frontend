import { useEffect, useState } from "react";
import CartCta from "../components/CartCta";
import Header from "../components/Header";
import ItemListHome from "../components/ItemListHome";
import "../assets/css/home.css";

function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/items/v1/", { method: "POST" })
      .then((response) => response.json())
      .then((result) => setItems(result.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <>
      <div className="phone-container">
        <Header title="Vishnu Cafe" table={9} />
        <ItemListHome data={items} />
        <CartCta />
      </div>
    </>
  );
}

export default Home;
