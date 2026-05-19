import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import Particle from "../Particle";
import { AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";

const CONTACT_EMAIL = "Hashem321975@gmail.com";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [validated, setValidated] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (!formEl.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      "",
      form.message,
    ].join("\n");

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      form.subject || `Portfolio message from ${form.name}`
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSubmitted(true);
    setValidated(false);
    setForm(initialForm);
  };

  return (
    <section>
      <Container fluid className="contact-section">
        <Particle />
        <Container>
          <Row className="contact-header">
            <Col>
              <h1 className="project-heading">
                Get In <strong className="purple">Touch</strong>
              </h1>
              <p className="contact-lead">
                Have a project in mind or want to connect? Send a message and
                I&apos;ll get back to you as soon as I can.
              </p>
            </Col>
          </Row>

          {submitted && (
            <Alert
              variant="success"
              className="contact-alert"
              onClose={() => setSubmitted(false)}
              dismissible
            >
              Your email client should open with your message ready to send. If
              it didn&apos;t, email me directly at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="purple">
                {CONTACT_EMAIL}
              </a>
              .
            </Alert>
          )}

          <Row className="contact-content">
            <Col lg={7} className="contact-form-col">
              <div className="contact-card">
                <h3 className="contact-card-title">Send a message</h3>
                <Form
                  noValidate
                  validated={validated}
                  onSubmit={handleSubmit}
                  className="contact-form"
                >
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="contactName">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                        />
                        <Form.Control.Feedback type="invalid">
                          Please enter your name.
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3" controlId="contactEmail">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                        />
                        <Form.Control.Feedback type="invalid">
                          Please enter a valid email.
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3" controlId="contactSubject">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What is this about?"
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      Please add a subject.
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="contactMessage">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or question..."
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      Please write a message.
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Button variant="primary" type="submit" className="contact-submit-btn">
                    <AiOutlineMail style={{ marginBottom: "2px" }} /> Send message
                  </Button>
                </Form>
              </div>
            </Col>

            <Col lg={5} className="contact-info-col">
              <div className="contact-card contact-info-card">
                <h3 className="contact-card-title">Contact info</h3>

                <div className="contact-info-item">
                  <AiOutlineMail className="contact-info-icon purple" />
                  <div>
                    <span className="contact-info-label">Email</span>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="contact-info-value">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <FaMapMarkerAlt className="contact-info-icon purple" />
                  <div>
                    <span className="contact-info-label">Location</span>
                    <span className="contact-info-value">Calgary, Canada</span>
                  </div>
                </div>

                <div className="contact-info-item">
                  <span className="contact-info-label contact-social-label">Connect</span>
                  <div className="contact-social-links">
                    <a
                      href="https://github.com/HashemAW"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <AiFillGithub />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/hashemaw/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedinIn />
                    </a>
                  </div>
                </div>

                <p className="contact-info-note">
                  Prefer email? You can reach me directly at the address above.
                  I typically respond within 1–2 business days.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
    </section>
  );
}

export default Contact;
