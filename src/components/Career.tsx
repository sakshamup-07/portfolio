import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Emplay</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Software Engineer since November 2026, working on backend
              development with Python, SQL, and database technologies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineering Intern</h4>
                <h5>Lenskart</h5>
              </div>
              <h3>6 MOS</h3>
            </div>
            <p>
              Software Engineering Intern for approximately 6 months, ending
              August 2026. Worked with POS-related systems, Remote Edge APIs,
              Try Before You Buy (TBYB), and Distribution Centre (DC) approval
              workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Open Source Contributor</h4>
                <h5>WeMakeDevs Summer of Code</h5>
              </div>
              <h3>WSOC</h3>
            </div>
            <p>
              Contributor at WeMakeDevs Summer of Code (WSOC).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
