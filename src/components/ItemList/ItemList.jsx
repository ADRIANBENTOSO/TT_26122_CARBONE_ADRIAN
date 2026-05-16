import { Link } from "react-router-dom";
import { Item } from "../Item/Item";
import "./ItemList.css";

export const ItemList = ({ products }) => {
  // 1. Condición de guarda: si no hay productos, mostramos el mensaje y cortamos aquí.
  if (products.length === 0) {
    return <p>No hay productos!</p>;
  }

  // 2. Si hay productos, este return SI se ejecutará.
  return (
    <div className="products-container"> 
      {products.map((product) => (
        <Link to={`/product/${product.id}`} key={product.id}>
          <Item {...product} />
        </Link>
      ))}
    </div>
  );
};