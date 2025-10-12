import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";
import Container from "react-bootstrap/esm/Container";
import Titulo from "../Componentes/Titulo";

const QuemSomos = () => {
    return(
        <div class='QuemSomos'>
            <header>
                <NavbarMenu />
            </header>

            <Titulo tituloPagina='Quem Somos'/>

            <footer>
                <Rodape />
            </footer>
        </div>
    );
};

export default QuemSomos;