import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import { AiOutlineMail } from "react-icons/ai";

function ResumeNew() {
  return (
    <div>
      <Container fluid className="resume-section">
        <Particle />
        <Row style={{ justifyContent: "center", position: "relative", paddingBottom: 16 }}>
          <Button
            variant="primary"
            href="mailto:Hashem321975@gmail.com?subject=Resume%20request"
            style={{ maxWidth: "280px" }}
          >
            <AiOutlineMail />
            &nbsp;Request resume (PDF)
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
                  <p className="text-white-50 mt-3 mb-0" style={{ fontSize: "0.9rem" }}>
                    Add a PDF named <code>Hashem_Al-Wadeai_Resume.pdf</code> inside the{" "}
                    <code>public</code> folder if you want a one-click download link here.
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
                title="App Developer & Technical Support"
                org="Boqash"
                dates="Apr 2026 – Present"
                bullets={[
                  "React Native app using WordPress API, custom APIs, and Expo.",
                  "Technical support, maintenance, troubleshooting, and content or system assistance.",
                ]}
              />
              <ResumeItem
                title="Freelance Web Developer"
                org="Independent"
                dates="Dec 2022 – Present"
                bullets={[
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
                org="Boqash"
                dates="Jan 2025 – May 2025"
                bullets={["Responsive website and native Android app."]}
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
                dates="Expected Jun 2026"
                bullets={[
                  "Hands-on workflows with n8n, APIs, and LLMs; integrating agents and third-party services.",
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
