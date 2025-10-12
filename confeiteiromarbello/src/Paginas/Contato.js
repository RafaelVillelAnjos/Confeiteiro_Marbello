import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";
import  Titulo from "../Componentes/Titulo";

const Contato = () => {
    return(
        <div class='Contato'>
            <header>
                <NavbarMenu />
            </header>

            <Titulo tituloPagina={"Contato"}/>

            <footer>
                <Rodape />
            </footer>
        </div>
    );
};

export default Contato;