import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>Designed and developed by Hashem Al-Wadeai</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>Copyright © {year} HA</h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a
                href="https://github.com/HashemAW"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillGithub />
              </a>
            </li>
            <li className="social-icons">
              <a
                href="https://www.linkedin.com/in/hashemaw/"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
      <Row className="justify-content-center pb-3">
        <Col md="10" className="text-center" style={{ fontSize: "0.85rem", opacity: 0.75 }}>
          UI template based on{" "}
          <a
            href="https://github.com/soumyajit4419/Portfolio"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#c084f5" }}
          >
            Soumyajit Behera&apos;s Portfolio
          </a>
          .
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
