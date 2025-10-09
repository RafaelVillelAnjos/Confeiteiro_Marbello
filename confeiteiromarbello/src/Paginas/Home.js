import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";
import ImgUrso from "../Imagens/Urso-Cozinhando.png";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Home = () => {
    return(
        <div class='Home'> 
            <header>
                <NavbarMenu />
            </header>

            <Container className="Apresentacao">
                <Row>
                    <Col lg='6' md='6' sm='12'>
                        <div class='imgUrso'>
                            <img src={ImgUrso} alt="Ilustração do mascote da confeitaria preparando um a massa de um bolo."/>
                        </div>
                    </Col>

                    <Col lg='6' md='6' sm='12'>
                        <div class='textoApresentacao'>
                            <h1>Confeiteiro de Marbello</h1>
                            <p>Mais de 25 anos servindo qualidade e sabor para empresas e eventos de todos os portes. Temos soluções individualizadas para cada tipo de demanda.</p>
                        </div>
                    </Col>
                </Row>
            </Container>

            <footer>
                <Rodape />
            </footer>
        </div>

    );
};

export default Home;