import { useEffect, useState } from "react"
import { ItemList } from "../ItemList/ItemList";

export const ItemListContainer =() => {
  const [products,setProducts]=useState([])
  const [loading,setLoading]=useState (true)
 

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log("Hubo un error:", err))
      .finally(() => setLoading(false));     
  },[]);
  if(loading)return <p>cargando....</p>;
 

  return (
  <section>
 <ItemList   products={products}/>   
 </section>)

};

//el primer products es el nombre de la props y el  segundo es el estado 
//el primero es el que va arecibir ItemList  El nombre de la props que paso tiene que ser idéntico
//al que pase a ItemList