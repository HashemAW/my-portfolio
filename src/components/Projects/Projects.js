import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import clickoraImg from "../../Assets/Projects/clickora.png";
import humanityHandsImg from "../../Assets/Projects/humanity-hands.svg";
import boqashAiImg from "../../Assets/Projects/boqash-ai-monitor.svg";
import npcoImg from "../../Assets/Projects/npco.svg";
import boqashWebImg from "../../Assets/Projects/boqash.png";
import boqashAppImg from "../../Assets/Projects/boqash-app.png";
import unicellImg from "../../Assets/Projects/unicell.png";
import fynixImg from "../../Assets/Projects/fynix.png";
import familyFeudImg from "../../Assets/Projects/family-feud-gameplay.png";
import empathableImg from "../../Assets/Projects/empathable.png";
import waseelaImg from "../../Assets/Projects/waseela.png";
import therapediaImg from "../../Assets/Projects/therapedia.png";
import paperCraneImg from "../../Assets/Projects/paper-crane.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Selected freelance, contract, and academic work. Click{" "}
          <strong>Details</strong> or <strong>View case study</strong> on a card for a deeper look.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={clickoraImg}
              isBlog={false}
              title="Clickora — Amateur Football PWA"
              description="My flagship full-stack project: a progressive web app for amateur football communities, combining tournament management, player engagement, and real-time updates."
              featured={true}
              availability="Live demo currently unavailable"
              role="Full-Stack Developer (Clickora)"
              overview="Clickora brings the different parts of organising amateur football into one mobile-first experience: team formation, tournament management, pitch and referee coordination, and player engagement. The case study showcases the product and the technical work behind it, independent of the current deployment."
              highlights={[
                "Team formation and tournament workflows",
                "Role-based access for players, referees, and admins",
                "Real-time updates via Supabase",
                "Gamification with virtual earnings and leaderboards",
                "Figma-driven, mobile-first UI",
              ]}
              stack={[
                "Next.js",
                "TypeScript",
                "Supabase",
                "MongoDB",
                "Figma",
                "OpenAI API",
              ]}
            />
          </Col>


          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={humanityHandsImg}
              imageAlt="Illustration of Humanity Hands' bilingual web experience and CMS"
              isBlog={false}
              caseStudy={true}
              title="Humanity Hands — Humanitarian Website"
              description="Bilingual website redevelopment for a humanitarian organisation, combining a modern Next.js frontend with a WordPress content management system."
              role="Full-Stack Developer"
              overview="The project modernises a humanitarian organisation's digital presence while preserving editorial independence. Arabic and English share a consistent design and content model, with the Next.js frontend separated from the WordPress administration layer. The project is under development."
              highlights={[
                "Arabic and English routing, RTL/LTR layout and responsive design",
                "Headless WordPress integration and editable homepage content",
                "Optimised hero images with swipe and CMS-controlled autoplay",
                "Animated impact counters and an interactive Yemen map",
                "Structured programme, story and report pages",
              ]}
              stack={["Next.js", "TypeScript", "WordPress", "REST API", "Tailwind CSS", "next-intl"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={boqashAiImg}
              imageAlt="Conceptual diagram of the Boqash AI editorial workflow"
              isBlog={false}
              caseStudy={true}
              title="Boqash — AI News Monitor"
              description="An AI-assisted editorial pipeline for collecting international economic news, filtering relevance, clustering duplicate stories and drafting Arabic summaries for human review."
              role="Full-Stack Developer / AI Automation"
              overview="The tool helps an editorial team handle incoming economic news from multiple sources. It filters and classifies articles, groups related stories, generates concise Arabic summaries, and sends candidates for editorial review rather than automatically publishing them."
              highlights={[
                "RSS, API and web-source ingestion",
                "AI-assisted relevance classification and article scoring",
                "Duplicate detection and event clustering",
                "Arabic summary generation and human-in-the-loop review",
                "Cloud database-backed processing and workflow monitoring",
              ]}
              stack={["Node.js", "TypeScript", "Fastify", "Supabase", "PostgreSQL", "OpenAI API", "Telegram Bot API"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={npcoImg}
              imageAlt="Illustration of NPCO's responsive corporate website on desktop and mobile"
              isBlog={false}
              caseStudy={true}
              title="NPCO — Corporate Website"
              description="Bilingual corporate website for New Planet LTD Company, a food import, logistics and marketing business in Yemen."
              role="Web Developer"
              overview="A responsive Arabic and English corporate website designed for shared hosting. The implementation adapts a Next.js application to static HTML export so the site can be served without a Node.js runtime."
              highlights={[
                "Responsive corporate presentation and Arabic/English localisation",
                "Locale-aware static page generation and navigation",
                "Static export pipeline for Apache/Bluehost shared hosting",
                "Routing, sitemap and metadata adjustments for static deployment",
              ]}
              stack={["Next.js", "TypeScript", "React", "Tailwind CSS", "next-intl", "Apache"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={boqashWebImg}
              isBlog={false}
              title="Boqash — News & Media (Web)"
              description="WordPress-based news and pricing site with custom plugins, a unified content dashboard, and automated JSON imports for a Yemeni media client."
              demoLink="https://boqash.com"
              role="Web Developer (Contract)"
              overview="A bilingual Arabic news and media platform delivering economic and regional coverage. Custom WordPress plugins power editorial workflows, while automated importers keep pricing and short-form content in sync."
              highlights={[
                "Custom WordPress plugins and theme integration",
                "Unified dashboard for short news, summaries, and reports",
                "Automated content updates via JSON importer",
                "Mobile-responsive layout with notification UX",
                "Ongoing maintenance and performance tuning",
              ]}
              stack={["WordPress", "PHP", "JavaScript", "REST API", "MySQL"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={boqashAppImg}
              isBlog={false}
              title="Boqash — Mobile App (In Development)"
              description="Cross-platform mobile app for trusted Yemeni economic news, live pricing, and analysis — built with React Native (Expo) and RTL Arabic support."
              role="Mobile Developer"
              overview="The Boqash mobile experience extends the Boqash brand into a native-feeling app with onboarding, news feeds, and economic data. Currently in active development with a focus on performance, accessibility, and right-to-left layouts for Arabic users."
              highlights={[
                "React Native (Expo) with web preview for rapid iteration",
                "RTL-first Arabic UI and onboarding flow",
                "Economic news, pricing, and analysis modules",
                "Brand-aligned purple visual system",
                "In active development — not yet publicly released",
              ]}
              stack={[
                "React Native",
                "Expo",
                "TypeScript",
                "JavaScript",
                "REST API",
              ]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={unicellImg}
              isBlog={false}
              title="Unicell Technologies — Corporate Website"
              description="Corporate site for a Yemen-based communications company: services, sectors, partners, and bilingual lead-capture flows."
              ghLink="https://github.com/HashemAW/unicell-technologies"
              demoLink="https://unicell.com.ye/en/"
              role="Web Developer"
              overview="A professional marketing website for Unicell Technologies, highlighting integrated communication systems, value-added services, advanced equipment, and engineering consultancy."
              highlights={[
                "Bilingual Arabic / English experience",
                "Services, industries, and partner showcase",
                "Stats and trust signals for enterprise positioning",
                "Contact form with multi-channel business details",
              ]}
              stack={["Next.js", "TypeScript", "Tailwind CSS", "Vercel"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={fynixImg}
              isBlog={false}
              title="Fynix — Investment Company Website"
              description="Marketing site for a Saudi investment firm with bilingual content, theme switching, and CMS-backed pages."
              demoLink="https://fynix-website.vercel.app/"
              role="Full-Stack Developer (Contract)"
              overview="A polished company website for Fynix, focused on Saudi market investment messaging. Built with Next.js and Supabase so stakeholders can manage content independently."
              highlights={[
                "Bilingual Arabic / English routing",
                "Headless CMS on Supabase",
                "Dark / light theme toggle",
                "Contact and social integration",
              ]}
              stack={["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={waseelaImg}
              isBlog={false}
              title="Waseela Relief — Donations Platform"
              description="Charity website supporting dignified, sustainable livelihoods for families in Yemen — donation flows, impact reporting, and ongoing UX improvements."
              demoLink="https://waseelarelief.org/"
              role="Web Developer (Freelance)"
              overview="Waseela empowers Yemenis to build stable incomes through holistic, dignity-centered support. I contributed to the donation site over time, helping improve performance and user experience — work that supported roughly 30% higher donations."
              highlights={[
                "Donation and engagement flows for a registered Canadian charity",
                "Impact metrics and storytelling sections",
                "WordPress-based content management",
                "Performance and UX refinements over multiple releases",
                "Measurable uplift in donation conversions",
              ]}
              stack={["WordPress", "PHP", "JavaScript", "CSS3", "MySQL"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={therapediaImg}
              isBlog={false}
              title="Therapedia — Pediatric Rehabilitation"
              description="Next.js marketing site for a paediatric rehabilitation centre in Oman — services, team profiles, gallery, and bilingual routing."
              ghLink="https://github.com/HashemAW/therapediaWebsite"
              demoLink="https://therapedia-website.vercel.app/en"
              role="Frontend Developer"
              overview="A professional website for Therapedia Oman, a specialised paediatric rehabilitation centre. The site communicates services, expert credentials, and family-centred care with accessible design and English/Arabic support."
              highlights={[
                "Service and programme showcase pages",
                "Expert profiles and testimonials sections",
                "Bilingual English / Arabic routing",
                "Calm, trust-building visual design",
                "Deployed live on Vercel",
              ]}
              stack={["Next.js", "JavaScript", "CSS3", "Vercel"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={empathableImg}
              isBlog={false}
              title="Empathable — Secure Dashboard"
              description="Secure Firebase and React dashboard with OpenAI-generated summaries for faster, controlled information review."
              role="Full-Stack Developer (Contract)"
              overview="A confidential enterprise dashboard enabling authorised users to securely review sensitive data. OpenAI generates concise summaries while Firebase handles authentication and access control."
              highlights={[
                "Firebase Authentication with role-based access",
                "OpenAI-powered summaries",
                "Encrypted client–server data paths",
                "Audit logging for sensitive actions",
              ]}
              stack={["React", "Firebase", "OpenAI API", "TypeScript", "Node.js"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={familyFeudImg}
              isBlog={false}
              title="Family Feud — Interactive Game"
              description="Browser-based Family Feud-style game with password-protected question packs, team scoring, and moderator controls."
              demoLink="https://family-feud-8xrm-ba0m6gry0-hashemaws-projects.vercel.app/"
              role="Developer"
              overview="A React party game inspired by Family Feud. Moderators pick themed question packages (including a built-in Test Package), set team names, reveal answers, and track scores."
              highlights={[
                "Multiple themed question packages with password unlock",
                "Test Package for instant demo play",
                "Team naming, scoring, and strike mechanics",
                "Sound effects and reveal animations",
              ]}
              stack={["React", "JavaScript", "CSS3", "Vercel"]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={paperCraneImg}
              isBlog={false}
              title="Paper Crane Inc. — SAIT Capstone"
              description="Team capstone platform improving internal HR operations: dashboards, time-off processing, and training workflows for Paper Crane Inc."
              ghLink="https://github.com/HashemAW/Paper_Crane_back-end"
              role="Team Lead & Full-Stack Developer (SAIT)"
              overview="Led capstone development for Paper Crane Inc., delivering a platform that streamlined internal operations. Measured outcomes included roughly +40% dashboard efficiency, ~25% faster time-off processing, and ~50% higher training completions."
              highlights={[
                "Led a cross-functional student team through SAIT capstone delivery",
                "Spring Boot backend with React front-end dashboards",
                "Time-off request and approval workflows",
                "Training completion tracking and reporting",
                "Documented measurable operational improvements for the client",
              ]}
              stack={[
                "Spring Boot",
                "Java",
                "React",
                "JavaScript",
                "MySQL",
                "REST API",
              ]}
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
