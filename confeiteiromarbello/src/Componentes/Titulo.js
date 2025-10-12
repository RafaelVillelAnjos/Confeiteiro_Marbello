import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Titulo({tituloPagina}){
    return(
        <Container className='px-0' fluid>
            <Row>
                <Col lg='6' md='6' sm='6'>
                    <h2 class='Titulo'>{ tituloPagina }</h2>
                </Col>
            </Row>
        </Container>
    )
}

export default Titulo;