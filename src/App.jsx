import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import UseMemoExample from "./components/UseMemoExample";

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';


function Home() {
    return <main>HOME</main>;
}

function Customer() {
    const { name } = useParams();
    return <h1>Hello, {name}!</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <Navbar className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="/">React-Bootstrap</Navbar.Brand>
                        <Nav className="me-auto">
                            <NavDropdown title="React Hooks" id="basic-nav-dropdown">
                                <NavDropdown.Item href="/useMemo">useMemo</NavDropdown.Item>
              <NavDropdown.Item href="/customer/John">
                useParams
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
      </Container>
    </Navbar>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useMemo" element={<UseMemoExample />} />
                <Route path="/customer/:name" element={<Customer />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
