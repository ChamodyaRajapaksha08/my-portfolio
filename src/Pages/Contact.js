import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import './Contact.css'; 

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3500);
    e.target.reset();
  };

  return (
    <div className="py-5 bg-white min-vh-100 d-flex align-items-center">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-dark">
            Contact <span className="text-warning">Me</span>
          </h2>
          
          <div className="bg-warning mx-auto mt-2" style={{ width: '60px', height: '3px' }}></div>
        </div>
        <div className="text-center mb-5 text-dark contact-info-text">
          <p className="mb-2">Email: <span>chamodyarajapaksha088@gmail.com</span></p>
          <p className="mb-2">Phone: <span>+94 763939659</span></p>
          <p className="mb-2">
            GitHub: <a href="https://github.com/ChamodyaRajapaksha08" target="_blank" rel="noreferrer" className="text-primary fw-normal text-decoration-underline">github.com/ChamodyaRajapaksha08</a>
          </p>
        </div>
        <Row className="justify-content-center">
          <Col md={7} lg={6}>
            <Card className="bg-light p-4 rounded-4 shadow-sm contact-main-card">
              <Card.Body>
                <h4 className="fw-bold text-dark mb-4 border-start border-warning border-4 ps-3">
                  Send a Message
                </h4>
                {isSubmitted && (
                  <Alert variant="success" className="py-2 small rounded-3 fw-semibold">
                    Your message has been sent successfully!
                  </Alert>
                )}

                <Form onSubmit={handleFormSubmit}>
                  <Form.Group className="mb-3" controlId="contactName">
                    <Form.Label className="small fw-bold text-dark">Full Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter your name here" 
                      required 
                      className="border-secondary rounded-3"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="contactEmail">
                    <Form.Label className="small fw-bold text-dark">Email Address</Form.Label>
                    <Form.Control 
                      type="email" 
                      placeholder="Enter your email address" 
                      required 
                      className="border-secondary rounded-3"
                    />
                  </Form.Group>

                 
                  <Form.Group className="mb-4" controlId="contactMessage">
                    <Form.Label className="small fw-bold text-dark">Message</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={4} 
                      placeholder="Write your message..." 
                      required 
                      className="border-secondary rounded-3"
                    />
                  </Form.Group>
                  <Button 
                    type="submit" 
                    className="w-100 fw-bold rounded-3 py-2 shadow-sm contact-submit-btn"
                  >
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}