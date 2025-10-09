import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";
import Container from "react-bootstrap/esm/Container";


const QuemSomos = () => {
    return(
        <div>
            <header>
                <NavbarMenu />
            </header>
            <h1>Quem Somos</h1>

            

            <footer>
                <Rodape />
            </footer>
        </div>
    );
};

export default QuemSomos;