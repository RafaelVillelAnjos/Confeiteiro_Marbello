import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logoMarbello from '../Imagens/Logo-Marbello.png';
import { Link } from "react-router-dom";

const NavbarMenu = () => {
	return (
		<Navbar>
			<Container>
				<Navbar.Brand className="logo">
					<Link to="/LoginFuncionarios">
						<img src={logoMarbello} alt="Logo Confeiteiro de Marbello"></img>
					</Link>
				</Navbar.Brand>
				<Nav className="ms-auto">
					<Nav.Link className="menu">
						<Link to="/">Home</Link>
					</Nav.Link>
					<Nav.Link className="menu">
						<Link to="/Cardapio">Cardapio</Link>
					</Nav.Link>
					<Nav.Link className="menu">
						<Link to="/QuemSomos">Quem Somos</Link>
					</Nav.Link>
					<Nav.Link className="menu">
						<Link to="/Contato">Contato</Link>
					</Nav.Link>
				</Nav>
			</Container>
		</Navbar>
	);
};

export default NavbarMenu;

