import React from "react";
import { Col, Row } from "react-bootstrap";
import { SiFigma, SiLinux, SiAndroid, SiOpenai } from "react-icons/si";
import { HiOutlineSparkles } from "react-icons/hi";
import { TbWebhook } from "react-icons/tb";
import macOs from "../../Assets/TechIcons/Apple MacOSX.svg";
import chrome from "../../Assets/TechIcons/Google Chrome.svg";
import vsCode from "../../Assets/TechIcons/vscode.svg";
import intelliJ from "../../Assets/TechIcons/intellij-idea.svg";
import Postman from "../../Assets/TechIcons/Postman.svg";

/** Cursor-style mark (generic; not an official logo asset). */
function CursorIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M4 4h16v2H4V4zm0 7h10v2H4v-2zm0 7h16v2H4v-2zm12-7h4v2h-4v-2z" />
    </svg>
  );
}

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <img src={macOs} alt="macOS" className="tech-icon-images" />
        <div className="tech-icons-text">macOS</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <SiLinux fontSize={"28px"} />
        <div className="tech-icons-text">Linux</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={chrome} alt="Chrome" className="tech-icon-images" />
        <div className="tech-icons-text">Chrome</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={vsCode} alt="VS Code" className="tech-icon-images" />
        <div className="tech-icons-text">VS Code</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <div style={{ color: "#f5f5f5" }}>
          <CursorIcon />
        </div>
        <div className="tech-icons-text">Cursor</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={intelliJ} alt="IntelliJ" className="tech-icon-images" />
        <div className="tech-icons-text">IntelliJ</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={Postman} alt="Postman" className="tech-icon-images" />
        <div className="tech-icons-text">Postman</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <SiFigma fontSize={"26px"} />
        <div className="tech-icons-text">Figma</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <SiAndroid fontSize={"26px"} />
        <div className="tech-icons-text">Android</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <SiOpenai fontSize={"26px"} />
        <div className="tech-icons-text">OpenAI / ChatGPT</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <HiOutlineSparkles fontSize={"28px"} style={{ color: "#d4a574" }} />
        <div className="tech-icons-text">Claude</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <TbWebhook fontSize={"28px"} />
        <div className="tech-icons-text">n8n</div>
      </Col>
    </Row>
  );
}

export default Toolstack;
