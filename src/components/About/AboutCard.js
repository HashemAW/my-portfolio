import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I&apos;m <span className="purple">Hashem Al-Wadeai</span>{" "}
            from <span className="purple">Calgary, Canada</span>.
            <br />
            I&apos;m currently an{" "}
            <span className="purple">App Developer & Technical Support</span> at{" "}
            <span className="purple">Boqash</span>, and I take on{" "}
            <span className="purple">freelance web development</span> projects
            alongside that work.
            <br />
            I completed a{" "}
            <span className="purple">Software Development Diploma</span> at{" "}
            <span className="purple">SAIT</span> (GPA 3.5, Jason Lang Scholarship),
            and I&apos;m continuing training in{" "}
            <span className="purple">AI automation with n8n & LLMs</span> (expected
            06/2026).
            <br />
            <br />
            Outside of coding, I love staying curious and active:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Web & mobile side projects
            </li>
            <li className="about-activity">
              <ImPointRight /> Soccer and community initiatives
            </li>
            <li className="about-activity">
              <ImPointRight /> Gaming and exploring new AI tools
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            &quot;Build products that save people time and feel great to use.&quot;{" "}
          </p>
          <footer className="blockquote-footer">Hashem</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
