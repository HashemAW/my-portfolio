import React, { useRef, useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Spinner } from "react-bootstrap";
import emailjs from "@emailjs/browser";
import Particle from "../Particle";
import {
  AiOutlineMail,
  AiOutlineArrowRight,
  AiOutlineClockCircle,
  AiFillGithub,
} from "react-icons/ai";
import { FaLinkedinIn, FaMapMarkerAlt } from "react-icons/fa";

const CONTACT_EMAIL = "Hashem321975@gmail.com";

const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [validated, setValidated] = useState(false);
  const [status, setStatus] = useState({ type: null, message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const sendViaMailto = () => {
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      "",
      form.message,
    ].join("\n");
    const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      form.subject || `Portfolio message from ${form.name}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (!formEl.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setStatus({ type: null, message: "" });

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      sendViaMailto();
      setStatus({
        type: "warning",
        message:
          "Email service is not configured yet — your email client was opened as a fallback.",
      });
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          subject: form.subject,
          message: form.message,
          to_email: CONTACT_EMAIL,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus({
        type: "success",
        message: "Thanks! Your message has been sent — I'll reply soon.",
      });
      setForm(initialForm);
      setValidated(false);
    } catch (err) {
      setStatus({
        type: "danger",
        message:
          "Sorry, something went wrong sending your message. Please email me directly at " +
          CONTACT_EMAIL +
          ".",
      });
    } finally {
      setSending(false);
    }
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

          {status.type && (
            <Alert
              variant={status.type}
              className="contact-alert"
              onClose={() => setStatus({ type: null, message: "" })}
              dismissible
            >
              {status.message}
            </Alert>
          )}

          <Row className="contact-content">
            <Col lg={7} className="contact-form-col">
              <div className="contact-card">
                <h3 className="contact-card-title">Send a message</h3>
                <Form
                  ref={formRef}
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
                          disabled={sending}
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
                          disabled={sending}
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
                      disabled={sending}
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
                      disabled={sending}
                    />
                    <Form.Control.Feedback type="invalid">
                      Please write a message.
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Button
                    variant="primary"
                    type="submit"
                    className="contact-submit-btn"
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                        />
                        &nbsp;Sending...
                      </>
                    ) : (
                      <>
                        <AiOutlineMail style={{ marginBottom: "2px" }} />
                        &nbsp;Send message
                      </>
                    )}
                  </Button>
                </Form>
              </div>
            </Col>

            <Col lg={5} className="contact-info-col">
              <div className="contact-card contact-info-card">
                <div className="contact-info-header">
                  <h3 className="contact-card-title">Contact info</h3>
                  <span className="contact-availability">
                    <span className="contact-availability-dot" aria-hidden />
                    Available for new projects
                  </span>
                </div>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact-info-row contact-info-row--link"
                >
                  <span className="contact-info-icon-wrap">
                    <AiOutlineMail />
                  </span>
                  <div className="contact-info-text">
                    <span className="contact-info-label">Email</span>
                    <span className="contact-info-value">{CONTACT_EMAIL}</span>
                  </div>
                  <AiOutlineArrowRight className="contact-info-arrow" />
                </a>

                <div className="contact-info-row">
                  <span className="contact-info-icon-wrap">
                    <FaMapMarkerAlt />
                  </span>
                  <div className="contact-info-text">
                    <span className="contact-info-label">Location</span>
                    <span className="contact-info-value">Calgary, Canada</span>
                  </div>
                </div>

                <div className="contact-info-row">
                  <span className="contact-info-icon-wrap">
                    <AiOutlineClockCircle />
                  </span>
                  <div className="contact-info-text">
                    <span className="contact-info-label">Response time</span>
                    <span className="contact-info-value">Within 1–2 business days</span>
                  </div>
                </div>

                <div className="contact-info-divider" />

                <div className="contact-social-row">
                  <span className="contact-info-label">Connect</span>
                  <div className="contact-social-links">
                    <a
                      href="https://github.com/HashemAW"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="contact-social-chip"
                      data-network="github"
                    >
                      <AiFillGithub />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/hashemaw/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="contact-social-chip"
                      data-network="linkedin"
                    >
                      <FaLinkedinIn />
                    </a>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
    </section>
  );
}

export default Contact;
