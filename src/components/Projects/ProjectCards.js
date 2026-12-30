import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { HiOutlineDocumentText } from "react-icons/hi";
import ProjectDetailModal from "./ProjectDetailModal";

function ProjectCards(props) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Card className="project-card-view">
        <Card.Img variant="top" src={props.imgPath} alt={props.imageAlt || `${props.title} screenshot`} />
        <Card.Body>
          {props.featured && (
            <Badge bg="light" text="dark" className="mb-2">Featured case study</Badge>
          )}
          <Card.Title>{props.title}</Card.Title>
          <Card.Text style={{ textAlign: "justify" }}>
            {props.description}
          </Card.Text>

          {props.availability && (
            <p className="small mb-3">{props.availability}</p>
          )}

          <div className="project-card-buttons">
            {props.ghLink && (
              <Button variant="primary" href={props.ghLink} target="_blank">
                <BsGithub /> &nbsp;
                {props.isBlog ? "Blog" : "GitHub"}
              </Button>
            )}

            {!props.isBlog && props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
              >
                <CgWebsite /> &nbsp;Demo
              </Button>
            )}

            {/* Details button — always shown */}
            <Button
              variant="outline-light"
              className="project-details-btn"
              onClick={() => setShowModal(true)}
            >
              <HiOutlineDocumentText /> &nbsp;{props.featured || props.caseStudy ? "View case study" : "Details"}
            </Button>
          </div>
        </Card.Body>
      </Card>

      <ProjectDetailModal
        show={showModal}
        onHide={() => setShowModal(false)}
        project={{
          title: props.title,
          featured: props.featured,
          caseStudy: props.caseStudy,
          imageAlt: props.imageAlt,
          imgPath: props.imgPath,
          availability: props.availability,
          role: props.role,
          overview: props.overview || props.description,
          highlights: props.highlights,
          stack: props.stack,
          ghLink: props.ghLink,
          demoLink: props.demoLink,
        }}
      />
    </>
  );
}

export default ProjectCards;
