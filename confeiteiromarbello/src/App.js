import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Paginas/Home';
import Cardapio from './Paginas/Cardapio';
import QuemSomos from './Paginas/QuemSomos';
import Contato from './Paginas/Contato';
import LoginFuncionarios from './Paginas/LoginFuncionario';
import NavbarMenu from './Componentes/NavBarMenu';

function App() {
  return (
    <Router>
      <header>
        <NavbarMenu />
      </header>

      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Cardapio' element={<Cardapio />} />
          <Route path='/QuemSomos' element={<QuemSomos />} />
          <Route path='/Contato' element={<Contato />} />
          <Route path='/LoginFuncionarios' element={<LoginFuncionarios />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
