import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";
import Titulo from "../Componentes/Titulo";

const Cardapio = () => {
    return(
        <div class='Cardapio'>
            <header>
                <NavbarMenu />
            </header>
            
            <Titulo tituloPagina = 'Cardápio'/>

            <footer>
                <Rodape />
            </footer>
        </div>
    );
};

export default Cardapio;