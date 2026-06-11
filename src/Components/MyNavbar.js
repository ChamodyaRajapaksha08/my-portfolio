import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Container, Nav } from 'react-bootstrap';

export default function MyNavbar() {
  const location = useLocation(); 

  return (
    <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark" sticky="top" className="shadow-lg py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-warning">
          My Portfolio
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        
        
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-between w-100">
          <Nav className="ms-auto d-flex align-items-center">
            
            <Nav.Link 
              as={Link} 
              to="/" 
              className={`mx-md-3 px-md-3 fs-5 fw-semibold text-white ${location.pathname === '/' ? 'text-warning border-bottom border-warning border-2' : ''}`}
            >
              Home
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/about" 
              className={`mx-md-3 px-md-3 fs-5 fw-semibold text-white ${location.pathname === '/about' ? 'text-warning border-bottom border-warning border-2' : ''}`}
            >
              About Me
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/projects" 
              className={`mx-md-3 px-md-3 fs-5 fw-semibold text-white ${location.pathname === '/projects' ? 'text-warning border-bottom border-warning border-2' : ''}`}
            >
              Projects
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/contact" 
              className={`mx-md-3 px-md-3 fs-5 fw-semibold text-white ${location.pathname === '/contact' ? 'text-warning border-bottom border-warning border-2' : ''}`}
            >
              Contact
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}