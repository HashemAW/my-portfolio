import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I&apos;m a software developer focused on responsive web and mobile
              experiences. I enjoy shipping products that automate workflows,
              integrate AI where it helps, and make day-to-day work easier for
              teams and end users.
              <br />
              <br />
              I work most often with
              <i>
                <b className="purple">
                  {" "}
                  React, Next.js, TypeScript, WordPress, and React Native{" "}
                </b>
              </i>
              — backed by solid APIs, databases, and cloud services when the
              product needs them.
              <br />
              <br />
              Recent themes in my work include
              <i>
                <b className="purple">
                  {" "}
                  CMS-powered marketing sites, dashboards with AI-assisted
                  summaries,{" "}
                </b>
              </i>
              and PWAs with real-time updates and role-based access.
              <br />
              <br />
              I&apos;m based in{" "}
              <b className="purple">Calgary, Canada</b>, and I collaborate with
              clients and teams across discovery, build, and ongoing support.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
