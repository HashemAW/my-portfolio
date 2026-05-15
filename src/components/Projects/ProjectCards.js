import React, { useState } from "react";
import Card from "react-bootstrap/Card";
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
        <Card.Img variant="top" src={props.imgPath} alt="card-img" />
        <Card.Body>
          <Card.Title>{props.title}</Card.Title>
          <Card.Text style={{ textAlign: "justify" }}>
            {props.description}
          </Card.Text>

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
              <HiOutlineDocumentText /> &nbsp;Details
            </Button>
          </div>
        </Card.Body>
      </Card>

      <ProjectDetailModal
        show={showModal}
        onHide={() => setShowModal(false)}
        project={{
          title: props.title,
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
