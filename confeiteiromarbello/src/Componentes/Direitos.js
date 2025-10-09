import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Direitos = () => {
    const ano = new Date().getFullYear();

    return(
        <Container className="Direitos" fluid>
            <Row>
                <Col>
                    &copy; { ano } Confeiteiro de Marbello - Todos os Direitos Reservados 
                </Col>
            </Row>
        </Container>
    )
    

}

export default Direitos;