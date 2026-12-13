import React from "react";
import "../../styles/about.css";

export default function About() {
  return (
    <section className="p-5" id="about">
      <div className="p-lg-5 justify-content-center">
        <div className="text-center">
          <div id="aboutContent">
            <h2 className="statement-text pb-5">Hi! I'm Courtney👋</h2>
            <p>
              I'm a full-time <span>Physics and Astronomy</span> student at the
              University of Washington with a background in
              <span> technical management </span>
              and <span> coding</span>. I earned a
              <span> full stack web development </span>
              certificate through the University of Washington prior to pursuing
              my Astrophysics degree. Now I have the privilege of combining my
              interests in pursuit of being a part of
              <span> something bigger than myself</span>.
              <br />
              <br />
              I'm happy you found my tiny part of the internet and it's nice to
              meet you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
