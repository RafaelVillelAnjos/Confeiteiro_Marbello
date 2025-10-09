import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";
import Direitos from "../Componentes/Direitos";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Home = () => {
    return(
        <div>
            <header>
                <NavbarMenu />
            </header>

            <h1>Home</h1>

            <footer>
                <Rodape />
                <Direitos />
            </footer>
        </div>

    );
};

export default Home;