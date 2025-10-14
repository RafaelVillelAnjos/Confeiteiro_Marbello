import React from "react";
import NavbarMenu from "../Componentes/NavBarMenu";
import Rodape from "../Componentes/Rodape";
import ImgUrso from "../Imagens/Urso-Cozinhando.png";
import Img1 from "../Imagens/Img-Home1.webp";
import Img2 from "../Imagens/Img-Home2.jpg";
import Img3 from "../Imagens/Img-Home3.webp";
import Img4 from "../Imagens/Img-Home4.jpg";
import Img5 from "../Imagens/Img-Home5.jpg";
import Img6 from "../Imagens/Img-Home6.jpg";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const IrParaCardapio= () => {
    window.location.href = '/Cardapio';
}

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

            <Container className='ImagensHome' fluid>
                <Row>
                    <div class='linhaImg1'>
                        <Col lg='4' md='6' sm='12'>
                            <img src={Img1} alt='Foto de salgados vendidos no estabelecimento'/>
                        </Col>
                        
                        <Col lg='4' md='6' sm='12'>
                            <img src={Img2} alt='Foto de doces vendidos no estabelecimento'/>
                        </Col>

                        <Col lg='4' md='6' sm='12'>
                            <img src={Img3} alt='Foto de salgados vendidos no estabelecimento'/>                                                        
                        </Col>
                    </div>
                </Row>

                <Row>
                    <div class='linhaImg2'>
                        <Col lg='4' md='6' sm='12'>
                            <img src={Img4} alt='Foto de doces vendidos no estabelecimento'/>
                        </Col>
                        
                        <Col lg='4' md='6' sm='12'>
                            <img src={Img5} alt='Foto de salgados vendidos no estabelecimento'/>
                        </Col>   

                        <Col lg='4' md='6' sm='12'>
                            <img src={Img6} alt='Foto de doces vendidos no estabelecimento'/>                        
                        </Col>                                                                         
                    </div>
                </Row>

                <Row>
                    <Col lg='12' md='12' sm='12'>
                        <div class='btnMenu'>
                            <button onClick={IrParaCardapio}>Cardápio</button>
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