import { Link } from "react-router-dom";
import logo from"/img/iconos/icono-cafeteria2.png";

//C:\Users\domi\Desktop\TT-REACT JS\Pre-Lab\public\img\iconos\icono-cafeteria2.png
import "./Header.css"
import { Nav } from "../Nav/Nav";
export const Header =() => {
  return (
  <header>
    <div    className="logo-container">
        <Link to={"/"}>
        <img src={logo}/>
        <span>Café Café!!!</span>
        </Link>
    </div>
    <Nav/>
  </header>
  );
};