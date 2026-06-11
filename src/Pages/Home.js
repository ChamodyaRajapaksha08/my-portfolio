import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Home.css'; 

import myProfilePic from './my-pic.jpeg'; 

export default function Home() {
  return (
    <div className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <Container>
        <Row className="align-items-center">
          <Col md={7} className="text-center text-md-start mb-4 mb-md-0">
          
          
            <h1 className="display-4 fw-bold text-dark mb-3">
              Hello, I'm <span className="text-warning">Chamodya Rajapaksha</span>
            </h1>
            <p className="lead text-muted mb-4 home-lead-text">
            Welcome to my official portfolio! I am a passionate IT student at ITUM, University of Moratuwa.
            Dedicated to creating seamless and impactful user experiences. Looking for new internship opportunities!"
            </p>
            
        
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
             
              <Button 
                as={Link} 
                to="/projects" 
                size="lg" 
                className="shadow fw-bold px-4 py-2 home-action-btn"
              >
                View My Work
              </Button>
              <Button 
                as={Link} 
                to="/contact"  
                size="lg" 
                className="shadow fw-bold px-4 py-2 home-action-btn"
              >
                Contact Me
              </Button>
            </div>
          </Col>

         
          <Col md={5} className="text-center">
            
            <img 
              src={myProfilePic} 
              alt="Chamod Profile" 
              className="img-fluid rounded-circle shadow-lg home-profile-img"
            />
          </Col>
          
        </Row>
      </Container>
    </div>
  );
}