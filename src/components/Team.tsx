import React from "react";
import "./team.css";

const people = [
  {
    "name": "Marcia Bellamy",
    "role": "Treasury Operations",
    "bio": "Marcia maps how treasury teams investigate differences and what evidence an approver needs before they sign off.",
    "image": "/team-portraits/marcia-bellamy.jpg"
  },
  {
    "name": "Javier Madrigal",
    "role": "Data Engineering",
    "bio": "Javier designs the links between expected and observed balances so a reviewer can inspect each difference and its source.",
    "image": "/team-portraits/javier-madrigal.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-cashvariance" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Austin, United States</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the CashVariance team</Heading>
          <p>We bring treasury operations and engineering together around one question. Can a reviewer tell what caused the cash difference?</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
