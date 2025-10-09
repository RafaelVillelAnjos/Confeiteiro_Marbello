import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";

const Contato = () => {
    return(
        <div>
            <header>
                <NavbarMenu />
            </header>
            <h1>Contato</h1>

            <footer>
                <Rodape />
            </footer>
        </div>
    );
};

export default Contato;