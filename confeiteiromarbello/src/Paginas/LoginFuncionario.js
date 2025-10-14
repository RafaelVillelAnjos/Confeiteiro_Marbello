import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const LogarFuncionario = () => {

}

const LoginFuncionarios = () => {
    return(
        <div className='LoginFuncionarios'>
            <Container className="ContainerLogin">
                <Row>
                    <Col lg='6' md='6' sm='6'>
                        <div class="caixaLogin">
                            <h1>Cadastro de Produtos</h1>

                            <p>aaaaaaaaaaaaaaaaaaa</p>

                            <input type="text" placeholder="Senha" id="inputSenha"/>

                            <br />

                            <button onClick={LogarFuncionario}>Entrar</button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default LoginFuncionarios;