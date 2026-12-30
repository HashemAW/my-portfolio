import React from "react";
import { Modal, Badge } from "react-bootstrap";
import { BsGithub, BsGlobe } from "react-icons/bs";
import { MdOutlinePrivacyTip } from "react-icons/md";

function ProjectDetailModal({ show, onHide, project }) {
  if (!project) return null;

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      className="project-detail-modal"
    >
      <Modal.Header closeButton className="project-modal-header">
        <Modal.Title className="project-modal-title">
          {project.title}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="project-modal-body">
        {/* Confidentiality notice */}
        <div className="project-modal-disclaimer">
          <MdOutlinePrivacyTip className="disclaimer-icon" />
          <p>
            <strong>Confidentiality Notice —</strong> Some details of this
            project are withheld in accordance with client confidentiality
            agreements and company privacy policies. The information shared
            here reflects work I personally contributed to and is approved for
            public disclosure.
          </p>
        </div>

        {(project.featured || project.caseStudy) && project.imgPath && (
          <img src={project.imgPath} alt={project.imageAlt || `${project.title} screenshot`} className="img-fluid rounded mb-3" />
        )}
        {project.availability && (
          <div className="project-modal-section">
            <h6 className="project-modal-section-title">Availability</h6>
            <p>{project.availability}. The screenshots and case study document the original project.</p>
          </div>
        )}

        {/* Role & context */}
        {project.role && (
          <div className="project-modal-section">
            <h6 className="project-modal-section-title">Role</h6>
            <p>{project.role}</p>
          </div>
        )}

        {/* Overview */}
        {project.overview && (
          <div className="project-modal-section">
            <h6 className="project-modal-section-title">Overview</h6>
            <p>{project.overview}</p>
          </div>
        )}

        {/* Key highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="project-modal-section">
            <h6 className="project-modal-section-title">Key Highlights</h6>
            <ul className="project-modal-list">
              {project.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech stack */}
        {project.stack && project.stack.length > 0 && (
          <div className="project-modal-section">
            <h6 className="project-modal-section-title">Tech Stack</h6>
            <div className="project-modal-tags">
              {project.stack.map((tech, i) => (
                <Badge key={i} className="project-tech-badge">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        <div className="project-modal-links">
          {project.ghLink && (
            <a
              href={project.ghLink}
              target="_blank"
              rel="noopener noreferrer"
              className="project-modal-link"
            >
              <BsGithub /> View on GitHub
            </a>
          )}
          {project.demoLink && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="project-modal-link project-modal-link--demo"
            >
              <BsGlobe /> Live Demo
            </a>
          )}
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default ProjectDetailModal;
