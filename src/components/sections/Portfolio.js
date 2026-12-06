import React from "react";
import "../../styles/portfolio.css";
import bens_diner from "../../assets/project-screenshots/bens_diner.png";
import google_scripts from "../../assets/project-screenshots/google_scripts.png";
import compliment_bot from "../../assets/project-screenshots/compliment_bot.png";
import javascript_drum_set from "../../assets/project-screenshots/javascript_drum_set.png";

import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Work() {
  const projectInfo = [
    {
      name: "Compliment-Bot",
      image: compliment_bot,
      description:
        "A Discord bot built with discord.js that uses slash commands to compliment users. This bot is designed to run on Heroku and register commands dynamically.",
      tech: ["JavaScript", "discord.js"],
      github: "https://github.com/struelensc/compliment-bot",
      type: "Solo",
    },
    {
      name: "Google Sheets Scripts",
      image: google_scripts,
      description:
        "This repository contains a collection of Google Apps Scripts that are designed to run on Google Sheets. These scripts provide automation and custom functionality for various tasks and workflows in our work environment.",
      tech: ["JavaScript", "Google Apps Scripts"],
      github: "https://github.com/struelensc/google-scripts",
      type: "Solo",
    },
    {
      name: "JavaScript Drum Set",
      image: javascript_drum_set,
      description:
        "This project is a simple JavaScript Drum Set that allows users to play different drum sounds by pressing specific keys on their keyboard. Each key corresponds to a different sound, and a visual effect is applied when a sound is played.",
      tech: ["JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/struelensc/javascript-drum-set",
      type: "Solo",
    },
    {
      name: "Ben's Diner",
      image: bens_diner,
      description:
        "This group project was to create a full stack web page application that allows restaurant customers to view a digital menu, and order food without a human server interface.",
      tech: [
        "Model-View-Controller Paradigm",
        "Handlebars.JS",
        "Bootstrap",
        "Express.js",
        "Node.JS",
        "MySQL",
        "Sequelize ORM",
      ],
      github: "https://github.com/wonjong2/Bens_Diner",
      deployed: "https://bens-diner.herokuapp.com/",
      type: "Group",
    },
  ];

  return (
    <section id="works">
      <h2 className="py-5 statement-text">Some things I've worked on</h2>
      <div class="coming-soon">
        <div class="status">
          <span class="label">Check back later...</span>
          <span class="eyes" aria-hidden="true">
            👀
          </span>
        </div>
        <a
          class="gh-link"
          href="https://github.com/struelensc"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            viewBox="0 0 16 16"
            width="18"
            height="18"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          <span> Peek at my GitHub in the meantime</span>
          <span class="arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      {/* <div>
        <Row className="row">
          {projectInfo.map((data, i) => (
            <Col className="project" sm={6}>
              <figure className="projectImage">
                <a href={data.github} target="_blank">
                  <img src={data.image} alt={"Screenshot of project"} />
                </a>
              </figure>
              <h4 className="mb-4">{data.name}</h4>
            </Col>
          ))}
        </Row>
      </div> */}
    </section>
  );
}

export default Work;
