import React, { useState, useEffect, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const RESUME_FILE = "Hashem_Al-Wadeai_Resume.pdf";

function ResumeNew() {
  const [width, setWidth] = useState(1200);
  const [numPages, setNumPages] = useState(null);
  const [pdfError, setPdfError] = useState(null);

  const resumeUrl = useMemo(() => {
    const base = (process.env.PUBLIC_URL || "").replace(/\/$/, "");
    const path = `${base}/${RESUME_FILE}`.replace(/\/{2,}/g, "/");
    if (typeof window !== "undefined") {
      return new URL(path, window.location.origin).href;
    }
    return path;
  }, []);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const pageScale = width > 786 ? 1.55 : 0.58;

  const handleDownload = async () => {
    try {
      const response = await fetch(resumeUrl);
      if (!response.ok) throw new Error("fetch failed");
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = RESUME_FILE;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      const link = document.createElement("a");
      link.href = resumeUrl;
      link.download = RESUME_FILE;
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  return (
    <div>
      <Container fluid className="resume-section">
        <Particle />
        <div className="resume-actions d-flex flex-wrap justify-content-center align-items-center gap-3 pb-3 px-2">
          <Button
            as="a"
            variant="primary"
            href={resumeUrl}
            download={RESUME_FILE}
            onClick={(e) => {
              e.preventDefault();
              handleDownload();
            }}
            style={{ maxWidth: "280px" }}
          >
            <AiOutlineDownload />
            &nbsp;Download CV (PDF)
          </Button>
          <Button
            as="a"
            variant="outline-light"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ maxWidth: "280px" }}
          >
            Open PDF in new tab
          </Button>
        </div>

        <Row className="resume py-3" style={{ justifyContent: "center" }}>
          {pdfError ? (
            <Col xs={12} md={10} className="text-center text-white-50">
              Could not load the PDF ({pdfError}). Confirm{" "}
              <code>public/{RESUME_FILE}</code> exists and redeploy.
            </Col>
          ) : (
            <Document
              file={resumeUrl}
              className="d-flex flex-column align-items-center"
              onLoadSuccess={({ numPages: n }) => {
                setNumPages(n);
                setPdfError(null);
              }}
              onLoadError={(err) => {
                setPdfError(err?.message || "load error");
                setNumPages(null);
              }}
              loading={<span className="text-white-50">Loading PDF…</span>}
            >
              {numPages &&
                Array.from({ length: numPages }, (_, i) => (
                  <Page
                    key={i + 1}
                    pageNumber={i + 1}
                    scale={pageScale}
                    className="mb-3"
                    renderAnnotationLayer
                    renderTextLayer={false}
                  />
                ))}
            </Document>
          )}
        </Row>

        <Row
          className="resume-actions"
          style={{ justifyContent: "center", position: "relative", paddingBottom: 24 }}
        >
          <Button
            as="a"
            variant="primary"
            href={resumeUrl}
            download={RESUME_FILE}
            onClick={(e) => {
              e.preventDefault();
              handleDownload();
            }}
            style={{ maxWidth: "280px" }}
          >
            <AiOutlineDownload />
            &nbsp;Download CV (PDF)
          </Button>
        </Row>

        <Container className="resume" style={{ maxWidth: 900 }}>
          <Card className="quote-card-view mb-4">
            <Card.Body>
              <Row>
                <Col md={12}>
                  <h2 className="purple" style={{ fontWeight: 700 }}>
                    Hashem Al-Wadeai
                  </h2>
                  <p className="text-white-50 mb-1">
                    Software developer · Calgary, Canada
                  </p>
                  <p className="mb-0">
                    <a href="mailto:Hashem321975@gmail.com" className="purple">
                      Hashem321975@gmail.com
                    </a>{" "}
                    · +1 403-829-4203
                  </p>
                  <p className="mb-0 mt-2">
                    <a
                      href="https://www.linkedin.com/in/hashemaw/"
                      target="_blank"
                      rel="noreferrer"
                      className="purple"
                    >
                      LinkedIn
                    </a>
                    {" · "}
                    <a
                      href="https://github.com/HashemAW"
                      target="_blank"
                      rel="noreferrer"
                      className="purple"
                    >
                      GitHub
                    </a>
                  </p>
                </Col>
              </Row>
              <hr style={{ borderColor: "rgba(255,255,255,0.15)" }} />
              <p style={{ textAlign: "justify", color: "white" }}>
                Innovative software developer skilled in responsive web and mobile
                applications with React, Next.js, and WordPress. Comfortable
                shipping automation, CMS-driven sites, and dashboards that improve
                operations and user experience.
              </p>
            </Card.Body>
          </Card>

          <Card className="quote-card-view mb-4">
            <Card.Body>
              <h3 className="purple">Experience</h3>
              <ResumeItem
                title="Freelance Web Developer"
                org="Independent"
                dates="Dec 2022 – Present"
                bullets={[
                  "Ongoing contract work: React Native (Expo), WordPress and custom APIs, release maintenance, troubleshooting, and client enablement.",
                  "Fynix (Apr 2026): company site with CMS; Next.js, TypeScript, Supabase.",
                  "Empathable: secure Firebase/React dashboard with OpenAI summaries (2024–2025).",
                  "Medical e‑commerce: React + WooCommerce (Jul–Nov 2023).",
                  "Tech Prince George’s: site supporting a Maryland tech innovation mission (May–Jul 2024).",
                  "Waseela Relief: donation site; supported growth with ~30% higher donations (2022–present).",
                ]}
              />
              <ResumeItem
                title="Next.js Developer"
                org="Clickora"
                dates="May 2025 – Jan 2026"
                bullets={[
                  "Progressive web app for amateur football: teams, tournaments, virtual earnings, field/referee management, roles, gamification, and real-time updates (Next.js, TypeScript, Supabase, MongoDB, Figma, AI).",
                  "WordPress news/pricing platform with Android support; custom plugins, unified content dashboard, JSON importer automation.",
                ]}
              />
              <ResumeItem
                title="Web & Mobile Developer"
                org="Contract"
                dates="Jan 2025 – May 2025"
                bullets={["Responsive website and native Android app for a product team."]}
              />
              <ResumeItem
                title="Mobile Developer"
                org="YemenEco"
                dates="Apr 2025 – May 2025"
                bullets={[
                  "Converted YemenEco’s website into a native Android app for better mobile reach.",
                ]}
              />
              <ResumeItem
                title="Capstone — Paper Crane Inc."
                org="SAIT"
                dates="Sep 2022 – Apr 2023"
                bullets={[
                  "Led platform work improving internal operations: ~+40% dashboard efficiency, ~−25% time-off processing time, ~+50% training completions.",
                ]}
              />
            </Card.Body>
          </Card>

          <Card className="quote-card-view mb-4">
            <Card.Body>
              <h3 className="purple">Education</h3>
              <ResumeItem
                title="AI Automation: LLM Apps & AI Agents (n8n & APIs)"
                org="Professional training"
                dates="Completed Jun 2026"
                bullets={[
                  "Built practical AI-powered automations with n8n, APIs, and LLMs; agents, third-party integrations, and deployable workflows.",
                ]}
              />
              <ResumeItem
                title="Software Development Diploma"
                org="SAIT"
                dates="Apr 2023"
                bullets={[
                  "OOP, web development, databases, networking, agile methods.",
                  "Jason Lang Scholarship; GPA 3.5.",
                ]}
              />
            </Card.Body>
          </Card>

          <Card className="quote-card-view mb-5">
            <Card.Body>
              <h3 className="purple">Technical skills</h3>
              <p style={{ color: "white", textAlign: "justify" }}>
                Java, Python, C++, C, TypeScript, JavaScript, PHP, React Native,
                Next.js, AI automation, Spring Boot, Firebase, WordPress, Bootstrap,
                Docker, Supabase, MongoDB, MySQL, PostgreSQL, Figma, GitHub, REST
                APIs, Adobe XD, SEO, Linux, Android, n8n, agile delivery, QA &
                testing, CMS customization, workflow automation, UX optimization.
              </p>
            </Card.Body>
          </Card>
        </Container>
      </Container>
    </div>
  );
}

function ResumeItem({ title, org, dates, bullets }) {
  return (
    <div className="mb-4">
      <Row>
        <Col md={8}>
          <strong style={{ color: "white" }}>{title}</strong>
          <div className="purple">{org}</div>
        </Col>
        <Col md={4} className="text-md-end text-white-50">
          {dates}
        </Col>
      </Row>
      <ul style={{ marginTop: 8, marginBottom: 0, color: "white" }}>
        {bullets.map((b, i) => (
          <li key={i} style={{ textAlign: "justify" }}>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ResumeNew;
