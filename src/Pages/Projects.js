import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Projects.css'; 

export default function Projects() {
  const myProjects = [
    {
      id: 1,
      title: "ExamIGO - Attendance System",
      description: "A comprehensive QR-code based web application designed for higher education institutes to streamline student attendance. It features dynamic module management, individual profile customization, and an analytical dashboard that visualizes real-time statistical reports and monthly summaries.",
      tech: ["HTML", "CSS", "JavaScript", "MySQL"],
      github: "https://github.com/ChamodyaRajapaksha08/ExamIGO-QR-based-Attendance-System", 
    },
    {
      id: 2,
      title: "HR Management System",
      description: " A modern, automated HR Management platform developed to optimize workplace operations. It features a highly responsive frontend for seamless employee record and leave tracking, backed by a high-performance, secure RESTful API for efficient data processing.",
      tech: ["Golang", "Vue.js", "REST API", "PostgreSQL"], 
      github: "https://github.com/Nisansala26/HR_Management_System.git", 
    },
    {
      id: 3,
      title: "DocRoad - Roadside Assistance System",
      description: "A real-time emergency service platform designed to seamlessly connect stranded motorists with nearby towing and mechanical assistance.",
      tech: ["Flutter" , "Node.js", "Express", "MongoDB"],
      github: "https://github.com/sadiya0001/DocRoad.git",
    }
  ];

  return (
   
    <div className="py-5 light-projects-section min-vh-100 d-flex align-items-center bg-white">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-dark">
            My <span className="text-warning-custom">Projects</span>
          </h2>
          <div className="custom-heading-line mx-auto mt-2"></div>
        </div>

        
        <Row className="g-4 justify-content-center">
          {myProjects.map((project) => (
            <Col key={project.id} lg={4} md={6} sm={12}>
             
              <Card className="h-100 light-project-card border-1 rounded-4 overflow-hidden">
                <Card.Body className="d-flex flex-column justify-content-between p-4">
                  <div>
                    <h5 className="fw-bold text-dark mb-3 project-title-custom">{project.title}</h5>
                    <p className="text-secondary small mb-4 project-desc-custom">
                      {project.description}
                    </p>
                  </div>

                  <div>
                  
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t, idx) => (
                        <span 
                          key={idx} 
                          className="project-tech-badge-custom"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="custom-github-btn btn w-100 fw-bold py-2"
                    >
                      View on GitHub
                    </a>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}