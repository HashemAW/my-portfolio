import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import chatify from "../../Assets/Projects/chatify.png";
import editor from "../../Assets/Projects/codeEditor.png";
import bitsOfCode from "../../Assets/Projects/blog.png";
import emotion from "../../Assets/Projects/emotion.png";
import leaf from "../../Assets/Projects/leaf.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Selected work from freelance roles and product teams. Swap in your own
          screenshots under <code>src/Assets/Projects/</code> when ready.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Amateur Football PWA (Clickora)"
              description="Progressive web app that organizes amateur football players into teams for tournaments and virtual earnings. Includes field and referee management, roles, gamification, and real-time updates. Stack: Next.js, TypeScript, Supabase, MongoDB, Figma, and AI integrations."
              ghLink="https://github.com/HashemAW"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Clickora — News & Pricing Platform"
              description="WordPress-based news and pricing experience with Android support for a Yemeni client. Custom plugins, unified content dashboard for short news, summaries, and detailed reports, plus automated content updates via a JSON importer."
              ghLink="https://github.com/HashemAW"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Fynix — Company Website & CMS"
              description="Marketing site with CMS controls so the team can manage content without developer bottlenecks. Built with Next.js, TypeScript, and Supabase."
              ghLink="https://github.com/HashemAW"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Empathable — Secure Dashboard"
              description="Secure Firebase and React dashboard with OpenAI-generated summaries to help users review information faster while keeping access controlled."
              ghLink="https://github.com/HashemAW"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Waseela Relief — Donations"
              description="Donation website built and supported over time; optimizations and UX work contributed to a roughly 30% lift in donations."
              ghLink="https://github.com/HashemAW"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Medical Equipment — E‑commerce"
              description="React storefront integrated with WooCommerce for medical equipment, focused on clear product discovery, performance, and maintainable content workflows."
              ghLink="https://github.com/HashemAW"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
