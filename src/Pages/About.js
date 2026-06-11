import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './About.css'; 

export default function About() {
  const skills = [
    "Java", "Spring Boot", "React.js", "Figma (UI/UX)", "SQL"
  ];

  return (
    <div className="py-5 bg-white min-vh-100 d-flex align-items-center">
      <Container>
    
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-dark">
            About <span className="text-warning">Me</span>
          </h2>
          <div className="bg-warning mx-auto mt-2 about-title-line"></div>
        </div>

        <Row className="g-4 justify-content-center">
        
          <Col md={7}>
            <Card className="h-100 bg-light p-4 rounded-4 shadow-sm about-main-card">
              <Card.Body>
                <h4 className="fw-bold text-dark mb-4 border-start border-warning border-4 ps-3">
                  My Education & Career Goals
                </h4>
                
                <p className="small mb-3 text-secondary about-text-p">
                  Currently, I am pursuing my higher education in Information Technology at the <strong>Institute of Technology, University of Moratuwa (ITUM)</strong>. Through this academic journey, I am gaining strong foundational and practical knowledge in core areas like Object-Oriented Programming, Software Engineering methodologies, and modern web application development.
                </p>
                
                <p className="small mb-3 text-secondary about-text-p">
                  As my immediate next milestone, I am looking forward to stepping into the industry as a <strong>Full-Stack Developer Intern</strong>. I am eager to apply my hands-on skills in developing reliable backend systems using Spring Boot and crafting interactive user interfaces with React.js.
                </p>
                
                <p className="small mb-4 text-secondary about-text-p">
                  Looking ahead into the future, my ultimate vision is to excel as a <strong>Senior Full-Stack Engineer and UI/UX Designer</strong>. I am highly driven to design and engineer scalable software solutions that deliver exceptional user experiences while effectively solving practical, real-world problems.
                </p>

                
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 bg-light p-4 rounded-4 shadow-sm about-main-card">
              <Card.Body>
                <h4 className="fw-bold text-dark mb-4 border-start border-warning border-4 ps-3">
                  Technical Skills
                </h4>
                <p className="text-secondary small mb-4">
                  Here are the core technologies and frameworks I specialize in to build dynamic web solutions:
                </p>
                
              
                <div className="d-flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <div 
                      key={index}
                      className="px-3 py-2 small fw-bold text-dark rounded-3 shadow-sm border border-warning about-skill-badge"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}