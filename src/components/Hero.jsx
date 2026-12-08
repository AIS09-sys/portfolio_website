import React, { useEffect, useState } from "react";
import CV from "./CV";

function Hero() {
  const [showCV, setShowCV] = useState(false);

  const handleCV = (e) => {
    e.preventDefault();
    setShowCV(true);
  };

  const closeCV = () => {
    setShowCV(false);
  };

  useEffect(() => {
    if (showCV) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("cv-open");
    } else {
      document.body.style.overflow = "";
      document.body.classList.remove("cv-open");
    }

    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("cv-open");
    };
  }, [showCV]);

  return (
    <>
      <section className="hero" id="home">

        <div className="hero-background-text">
          DEVELOPER
        </div>

        <div className="hero-top">
          <p>PORTFOLIO</p>
        </div>

        <div className="hero-main">

          {/* LEFT SIDE */}

          <div className="hero-content">

            <p className="small-heading">
              HELLO, I'M
            </p>

            <h1>
              ALISH
              <br />
              NEUPANE
            </h1>

            <div className="hero-role">
              WEB DEVELOPER
              <span>✦</span>
              BIT STUDENT
            </div>

            <p className="hero-description">
              I enjoy learning technology by building real projects.
              Currently exploring React, web development and modern
              development tools.
            </p>

            <div className="hero-buttons">

              <a
                href="#projects"
                className="main-link"
              >
                VIEW MY WORK ↗
              </a>

              <a
                href="#contact"
                className="secondary-link"
              >
                CONTACT ME
              </a>

              <a
                href="#cv"
                className="secondary-link"
                onClick={handleCV}
              >
                View CV ↓
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="identity-wrapper">

            <div className="small-circle"></div>

            <div className="identity-card">

              <div className="identity-top">
                <span>PROFILE / 001</span>
                <span>2026</span>
              </div>

              <div className="portrait">

                <div className="portrait-number">
                  AN
                </div>

              </div>

              <div className="identity-bottom">

                <div>
                  <span>NAME</span>
                  <p>ALISH NEUPANE</p>
                </div>

                <div>
                  <span>ROLE</span>
                  <p>WEB DEVELOPER</p>
                </div>

              </div>

              <div className="barcode">
                ||||| || ||| ||||| || ||||
              </div>

            </div>

            <div className="side-label">
              BASED IN NEPAL
            </div>

          </div>

        </div>

        {/* MOVING INFO */}

        <div className="info-marquee">

          <div className="info-track">

            <div className="info-item">
              <span>LOCATION</span>
              <p>Nepal</p>
            </div>

            <div className="info-item">
              <span>CURRENTLY</span>
              <p>Learning React</p>
            </div>

            <div className="info-item">
              <span>FOCUS</span>
              <p>Web Development</p>
            </div>

            <div className="info-item">
              <span>STATUS</span>
              <p>Building Projects</p>
            </div>

            {/* DUPLICATE */}

            <div className="info-item">
              <span>LOCATION</span>
              <p>Nepal</p>
            </div>

            <div className="info-item">
              <span>CURRENTLY</span>
              <p>Learning React</p>
            </div>

            <div className="info-item">
              <span>FOCUS</span>
              <p>Web Development</p>
            </div>

            <div className="info-item">
              <span>STATUS</span>
              <p>Building Projects</p>
            </div>

          </div>

        </div>

      </section>

      {/* CV MODE */}

      {showCV && (
        <div className="cv-overlay">
          <CV closeCV={closeCV} />
        </div>
      )}
    </>
  );
}

export default Hero;