import React from "react";
import "../styles/header.css";
import resume from "../files/Resume.pdf";
import resumeIcon from "../assets/contact-icons/resume.png";

function Header({ isSmallScreen }) {
  return (
    <nav>
      <div
        className={`header-wrapper navbar justify-content-lg-between ${
          isSmallScreen ? "justify-content-left" : ""
        }`}
      >
        <div className="title-block">
          <h1 className="statement-text" aria-label="Courtney Struelens">
            courtney struelens
          </h1>
          <p className="tagline">
            {isSmallScreen
              ? "physics & astronomy student | developer"
              : "physics & astronomy student | developer | curious about how things work."}
          </p>
        </div>

        <a className="icon" href={resume} target="_blank" rel="noreferrer">
          <img src={resumeIcon} alt="Resume icon" />
        </a>
      </div>
    </nav>
  );
}

export default Header;
