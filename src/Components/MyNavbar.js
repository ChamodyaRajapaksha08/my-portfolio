import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Container, Nav } from 'react-bootstrap';
import './MyNavbar.css'; 

export default function MyNavbar() {
  const location = useLocation(); 

  return (
    <Navbar collapseOnSelect expand="lg" sticky="top" className="custom-navbar shadow-lg py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 navbar-brand-logo">
          My Portfolio
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="responsive-navbar-nav" className="navbar-toggler-icon-custom" />
        
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-between w-100">
          <Nav className="ms-auto d-flex align-items-center">
            
            <Nav.Link 
              as={Link} 
              to="/" 
              className={`nav-link-item ${location.pathname === '/' ? 'active-nav-link' : ''}`}
            >
              Home
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/about" 
              className={`nav-link-item ${location.pathname === '/about' ? 'active-nav-link' : ''}`}
            >
              About Me
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/projects" 
              className={`nav-link-item ${location.pathname === '/projects' ? 'active-nav-link' : ''}`}
            >
              Projects
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/contact" 
              className={`nav-link-item ${location.pathname === '/contact' ? 'active-nav-link' : ''}`}
            >
              Contact
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}