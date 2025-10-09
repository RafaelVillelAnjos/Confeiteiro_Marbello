import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";

const Cardapio = () => {
    return(
        <div>
            <header>
                <NavbarMenu />
            </header>
            <h1>Cardapio</h1>

            <footer>
                <Rodape />
            </footer>
        </div>
    );
};

export default Cardapio;