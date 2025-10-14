import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const LogarFuncionario = () => {
    const senhaLogin = document.getElementById('inputSenha').value;
    senhaCorreta = 'adm123';

    if(senhaLogin != )


}

const LoginFuncionarios = () => {
    return(
        <div className='LoginFuncionarios'>
            <Container className="ContainerLogin">
                <Row>
                    <Col lg='6' md='6' sm='6'>
                        <div class="caixaLogin">
                            <h1>Cadastro de Produtos</h1>

                            <p>A tela de <a>Cadastro de Produtos</a> é exclusiva para funcionários. Para acessá-la, digite a senha no campo abaixo</p>

                            <input type="password" placeholder="Senha" id="inputSenha"/>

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